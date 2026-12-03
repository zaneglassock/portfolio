import { connection } from "next/server";
import pkg from "../../../../package.json";

/**
 * Liveness check. `connection()` opts this handler out of build-time
 * prerendering (required under cacheComponents) so every request reports
 * fresh state. Never return secret values — only whether they are configured.
 */
export async function GET() {
  await connection();

  return Response.json(
    {
      status: "ok",
      time: new Date().toISOString(),
      version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? pkg.version,
      anthropicConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
