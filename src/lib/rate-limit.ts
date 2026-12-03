/**
 * Minimal in-memory rate limiting for visitor-facing model routes.
 *
 * Two layers: a per-client sliding window and a global daily ceiling that
 * bounds total API spend. State lives in module scope, so on serverless hosts
 * each warm instance keeps its own counters — adequate for a low-traffic
 * portfolio, but swap in a shared store (e.g. Redis/KV) if traffic grows.
 */

type Window = { timestamps: number[] };

type RateLimitOptions = {
  /** Max requests per client inside `windowMs`. */
  limit: number;
  windowMs: number;
  /** Max requests across all clients per UTC day. */
  dailyLimit: number;
};

export type RateLimitResult =
  | { ok: true; remaining: number }
  | { ok: false; retryAfterSeconds: number; scope: "client" | "global" };

export function createRateLimiter({ limit, windowMs, dailyLimit }: RateLimitOptions) {
  const clients = new Map<string, Window>();
  let day = currentUtcDay();
  let dayCount = 0;

  return function check(key: string, now = Date.now()): RateLimitResult {
    const today = currentUtcDay(now);
    if (today !== day) {
      day = today;
      dayCount = 0;
    }
    if (dayCount >= dailyLimit) {
      return {
        ok: false,
        scope: "global",
        retryAfterSeconds: Math.ceil((nextUtcMidnight(now) - now) / 1000),
      };
    }

    const entry = clients.get(key) ?? { timestamps: [] };
    entry.timestamps = entry.timestamps.filter((t) => now - t < windowMs);

    if (entry.timestamps.length >= limit) {
      clients.set(key, entry);
      const oldest = entry.timestamps[0];
      return {
        ok: false,
        scope: "client",
        retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
      };
    }

    entry.timestamps.push(now);
    clients.set(key, entry);
    dayCount += 1;

    // Opportunistic cleanup so the map can't grow without bound.
    if (clients.size > 5_000) {
      for (const [k, w] of clients) {
        if (w.timestamps.every((t) => now - t >= windowMs)) clients.delete(k);
      }
    }

    return { ok: true, remaining: limit - entry.timestamps.length };
  };
}

/** Best-effort client identifier from standard proxy headers. */
export function clientKeyFromHeaders(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip") || "anonymous";
}

function currentUtcDay(now = Date.now()): string {
  return new Date(now).toISOString().slice(0, 10);
}

function nextUtcMidnight(now: number): number {
  const d = new Date(now);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
}
