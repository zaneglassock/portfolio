/**
 * Where the lab studies keep their responses. Server-only.
 *
 * Today: a JSON-lines file in `.data/` (gitignored) when the filesystem is
 * writable, as in local development; otherwise module memory, which is lost on
 * every restart and is per-instance on serverless hosts. Before launch, add a
 * hosted implementation of `Store` (for example a key-value store) and
 * return it from `getStore`.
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

const stores = new Map<string, Store<unknown>>();

/** One store per study, e.g. "subway" → .data/subway-responses.jsonl. */
export function getStore<T>(name: string): Store<T> {
  let store = stores.get(name);
  if (!store) {
    store = new FileOrMemoryStore<unknown>(new FileStore(path.join(process.cwd(), ".data", `${name}-responses.jsonl`)));
    stores.set(name, store);
  }
  return store as Store<T>;
}
