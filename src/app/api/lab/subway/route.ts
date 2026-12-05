import { clientKeyFromHeaders, createRateLimiter } from "@/lib/rate-limit";
import { getStore } from "@/lib/lab/store";
import { responseSchema, summarize, type StoredResponse } from "@/lib/lab/subway-study";

const store = () => getStore<StoredResponse>("subway");

/**
 * /api/lab/subway: the Subway Car's opt-in study.
 *
 * POST one player's guesses about one stranger (only with their consent).
 * GET the aggregate: per stranger, a count, and per medium the mean closeness
 * and most-used cue once there are enough responses. Rows are never returned.
 */

const MAX_BODY_BYTES = 2_000;

const rateLimit = createRateLimiter({ limit: 12, windowMs: 10 * 60 * 1000, dailyLimit: 3_000 });

export async function GET() {
  const rows = await store().all();
  return Response.json(summarize(rows), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // The key is used only for rate limiting, in memory, and never stored.
  const limited = rateLimit(clientKeyFromHeaders(request.headers));
  if (!limited.ok) return Response.json({ ok: false }, { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } });

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return Response.json({ ok: false }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const parsed = responseSchema.safeParse(body);
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });

  const { stranger, guesses } = parsed.data;
  await store().add({ stranger, guesses, day: new Date().toISOString().slice(0, 10) });
  return Response.json({ ok: true });
}
