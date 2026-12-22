// app/api/build-info/route.ts
//
// 2026-12-22 — "which build is this instance running?" Hit it right after every deploy / PM2 restart.
// Diagnoses the RC/MCR/PCR old-vs-new design flips caused by a stale Node instance still answering behind
// IIS ARR. The id is the same BUILD_STAMP next.config.ts uses for generateBuildId + the x-build-id header.
// Always dynamic and uncacheable so a stale cache can never answer for it.
// DELIBERATELY buildId ONLY (no pid / node version / uptime / env switches) — it is public, don't leak internals.
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    { buildId: process.env.NEXT_PUBLIC_BUILD_ID ?? "unknown" },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
