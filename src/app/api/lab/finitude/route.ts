import { z } from "zod";
import { clientKeyFromHeaders, createRateLimiter } from "@/lib/rate-limit";
import { getStore } from "@/lib/lab/store";

/**
 * /api/lab/finitude: keeps what each visitor left in the square.
 *
 * POST one finished square: a PNG of it, the age the visit ended at, and how
 * many strokes were made. It is stored (Redis list `lab:<env>:finitude`) and,
 * when RESEND_API_KEY and FINITUDE_EMAIL_TO are set, emailed as an
 * attachment. Nothing about the visitor is kept beyond the day.
 */

type Kept = { day: string; age: number; strokes: number; png: string };

const store = () => getStore<Kept>("finitude");

const PREFIX = "data:image/png;base64,";
const MAX_BODY_BYTES = 1_500_000;

const schema = z.object({
  png: z.string().startsWith(PREFIX).max(MAX_BODY_BYTES),
  age: z.number().min(0).max(120),
  strokes: z.number().int().min(0).max(100_000),
});

// One visit per browser; a few per address allows shared networks.
const rateLimit = createRateLimiter({ limit: 4, windowMs: 60 * 60 * 1000, dailyLimit: 90 });

async function email(k: Kept) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.FINITUDE_EMAIL_TO;
  if (!key || !to) return;
  const years = Math.floor(k.age);
  const what = k.strokes === 0 ? "nothing drawn" : `${k.strokes} stroke${k.strokes === 1 ? "" : "s"}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FINITUDE_EMAIL_FROM ?? "Finitude and Form <onboarding@resend.dev>",
      to: [to],
      subject: `Finitude and Form: ${years} years, ${what}`,
      text: `A visit ended at ${years} years (${k.day}), with ${what}. The square is attached.`,
      attachments: [{ filename: `finitude-${k.day}-${years}y.png`, content: k.png.slice(PREFIX.length) }],
    }),
  });
  if (!res.ok) console.error("[finitude] email failed", res.status, await res.text().catch(() => ""));
}

export async function POST(request: Request) {
  // The key is used only for rate limiting, in memory, and never stored.
  const limited = rateLimit(clientKeyFromHeaders(request.headers));
  if (!limited.ok) return Response.json({ ok: false }, { status: 429 });

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES + 200) return Response.json({ ok: false }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });

  const kept: Kept = { ...parsed.data, day: new Date().toISOString().slice(0, 10) };
  await store().add(kept);
  await email(kept).catch((e) => console.error("[finitude] email error", e instanceof Error ? e.message : e));
  return Response.json({ ok: true });
}
