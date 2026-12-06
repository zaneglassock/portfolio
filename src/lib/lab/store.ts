/**
 * Where the lab studies keep their responses. Server-only.
 *
 * On Vercel: Upstash Redis (`RedisStore`). Serverless functions cannot write
 * files and lose memory on every cold start, so without Redis nothing persists.
 * Locally, without Redis env vars: a JSON-lines file in `.data/` (gitignored),
 * falling back to module memory if the file can't be written.
 */

import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

export interface Store<T> {
  add(r: T): Promise<void>;
  all(): Promise<T[]>;
}

class MemoryStore<T> implements Store<T> {
  private rows: T[] = [];
  async add(r: T) {
    this.rows.push(r);
  }
  async all() {
    return this.rows;
  }
}

class FileStore<T> implements Store<T> {
  constructor(private file: string) {}
  async add(r: T) {
    await mkdir(path.dirname(this.file), { recursive: true });
    await appendFile(this.file, JSON.stringify(r) + "\n", "utf8");
  }
  async all() {
    let text = "";
    try {
      text = await readFile(this.file, "utf8");
    } catch {
      return [];
    }
    return text
      .split("\n")
      .filter(Boolean)
      .flatMap((line) => {
        try {
          return [JSON.parse(line) as T];
        } catch {
          return [];
        }
      });
  }
}

/** Falls back to memory, for good, the first time the file can't be written. */
class FileOrMemoryStore<T> implements Store<T> {
  private memory: MemoryStore<T> | null = null;
  constructor(private file: FileStore<T>) {}
  async add(r: T) {
    if (!this.memory) {
      try {
        return await this.file.add(r);
      } catch (error) {
        console.error("[lab store] file store not writable; using memory", error instanceof Error ? error.message : error);
        this.memory = new MemoryStore<T>();
      }
    }
    await this.memory.add(r);
  }
  async all() {
    return this.memory ? this.memory.all() : this.file.all();
  }
}

/**
 * Upstash Redis over its REST API (connected through the Vercel Marketplace,
 * which sets KV_REST_API_URL and KV_REST_API_TOKEN). One list per study and
 * environment, so preview deployments never mix test rows into production.
 */
class RedisStore<T> implements Store<T> {
  constructor(
    private url: string,
    private token: string,
    private key: string,
  ) {}
  private async command(args: string[]): Promise<unknown> {
    const res = await fetch(this.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
    });
    const json = (await res.json()) as { result?: unknown; error?: string };
    if (!res.ok || json.error) throw new Error(`[lab store] redis ${args[0]} failed: ${json.error ?? res.status}`);
    return json.result;
  }
  async add(r: T) {
    await this.command(["RPUSH", this.key, JSON.stringify(r)]);
  }
  async all() {
    const rows = (await this.command(["LRANGE", this.key, "0", "-1"])) as string[];
    return rows.flatMap((line) => {
      try {
        return [JSON.parse(line) as T];
      } catch {
        return [];
      }
    });
  }
}

const stores = new Map<string, Store<unknown>>();

/**
 * One store per study. With Redis configured: the list `lab:<env>:<name>`.
 * Without it (local development): .data/<name>-responses.jsonl.
 */
export function getStore<T>(name: string): Store<T> {
  let store = stores.get(name);
  if (!store) {
    const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
    if (url && token) {
      store = new RedisStore<unknown>(url, token, `lab:${process.env.VERCEL_ENV ?? "development"}:${name}`);
    } else {
      if (process.env.VERCEL) console.error(`[lab store] no Redis configured; "${name}" responses will not persist`);
      store = new FileOrMemoryStore<unknown>(new FileStore(path.join(process.cwd(), ".data", `${name}-responses.jsonl`)));
    }
    stores.set(name, store);
  }
  return store as Store<T>;
}
