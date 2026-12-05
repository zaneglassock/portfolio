import { clientKeyFromHeaders, createRateLimiter } from "@/lib/rate-limit";
import { getStore } from "@/lib/lab/store";
import { phoneResponseSchema, summarizePhone, type StoredPhoneResponse } from "@/lib/lab/phone-study";

/**
 * /api/lab/phone: the opt-in study behind "What Was It For?".
 * POST one player's check-ins and kept features (only with their consent).
 * GET the aggregate. Rows are never returned.
 */

const store = () => getStore<StoredPhoneResponse>("phone");
const MAX_BODY_BYTES = 3_000;
const rateLimit = createRateLimiter({ limit: 6, windowMs: 10 * 60 * 1000, dailyLimit: 2_000 });

export async function GET() {
  return Response.json(summarizePhone(await store().all()), { headers: { "Cache-Control": "no-store" } });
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
  const parsed = phoneResponseSchema.safeParse(body);
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  await store().add({ ...parsed.data, day: new Date().toISOString().slice(0, 10) });
  return Response.json({ ok: true });
}
