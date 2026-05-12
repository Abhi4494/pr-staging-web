// =========================================================================
// POST /api/revalidate/head-script — manual cache-bust for the
// site-layout SEO/analytics head scripts (GTM, Clarity, webmaster tags).
// =========================================================================
//
// Why this exists (2026-05-12):
//   `fetchHeadScriptCached()` in `src/lib/common/api.cached.ts` wraps
//   the `master/seo-setting` endpoint with a 24-hour ISR cache
//   (`next: { revalidate: 86400 }`). The cached payload feeds the
//   <script> tags injected by the site root layouts — GTM container,
//   Clarity snippet, webmaster verification meta tags, RobotFile
//   URL, etc.
//
//   When SEO/marketing updates one of those (e.g. swaps the GTM
//   container ID, adds a new webmaster tag, rotates the Clarity ID),
//   the change is invisible to visitors until the 24h TTL expires or
//   a full redeploy ships. This route eliminates that wait.
//
//   The fetch in `fetchHeadScriptCached` is tagged with "head-script";
//   calling `revalidateTag("head-script")` here marks every cached
//   response for that tag stale. The next render of any layout that
//   calls `fetchHeadScriptCached()` re-fetches from the backend.
//
// What this does NOT cover:
//   - The axios-based `fetchHeadScript()` in `src/lib/seo-data/api.ts`
//     (used by `/robots.txt`). Axios bypasses Next.js's data cache, so
//     there's nothing for a tag to invalidate there. /robots.txt has
//     its own revalidate route (`/api/revalidate/robots`) that uses
//     `revalidatePath("/robots.txt")` to bust the route-handler output.
//
// How it's invoked:
//   - Programmatically: `POST /api/revalidate/head-script` (no body).
//   - Manually: visit `/admin/revalidate` and click the
//     "Revalidate head scripts" button in the Head Scripts section.
//
// Auth posture:
//   No auth check today — same posture as the other revalidate routes
//   in this folder. The parent admin page `/admin/revalidate` is host-
//   gated to localhost / *.vercel.app, so production visitors get a
//   404 instead of the button. Before exposing on production, follow
//   the TODO(security) plan in `/api/revalidate/authors/route.ts`.
//
// Why GET is also handled:
//   Convenience for "click a link in Slack" / pasting into the
//   browser address bar. GET has no body and triggers the same
//   revalidate call as POST.

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

// MUST match the tag string set on the fetch in
// `src/lib/common/api.cached.ts` (`fetchHeadScriptCached`). If you
// rename it there, rename it here.
const HEAD_SCRIPT_TAG = "head-script";

// =========================================================================
// POST handler — takes no body, revalidates the "head-script" tag.
// =========================================================================
// Note: the function intentionally takes no parameters. The head-script
// revalidate operation has no inputs (single fixed tag, no body), and
// the authors route's `request.json()` body-parsing pattern would just
// be dead weight here. Skipping the param also keeps the lint rule
// `@typescript-eslint/no-unused-vars` happy (the `_`-prefix convention
// is NOT honored by this repo's eslint config).
export async function POST() {
  // TODO(security): before production, gate this on either:
  //   (a) `.AspNetCore.Cookies` cookie + role check (admin only), OR
  //   (b) `process.env.REVALIDATE_TOKEN` query/header check, OR
  //   (c) middleware-level IP allowlist.
  // Today the route is unauthenticated to mirror the other revalidate
  // endpoints in this folder.

  // Wrap in try/catch so an unexpected internal failure surfaces as a
  // 500 with a JSON body the client can render, rather than the
  // Next.js error overlay / generic HTML 500 page.
  try {
    // revalidateTag returns void. It marks every cached fetch with
    // this tag stale; the next render that calls
    // `fetchHeadScriptCached()` re-runs the fetch from the backend.
    revalidateTag(HEAD_SCRIPT_TAG);

    return NextResponse.json({
      revalidated: true,
      timestamp: new Date().toISOString(),
      tag: HEAD_SCRIPT_TAG,
    });
  } catch (err) {
    // revalidateTag is not known to throw in current Next.js, but
    // defensive logging is cheap and saves a silent failure if the
    // internals change in a future minor.
    console.error("[revalidate/head-script] failed:", err);
    return NextResponse.json(
      {
        revalidated: false,
        tag: HEAD_SCRIPT_TAG,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    );
  }
}

// =========================================================================
// GET handler — same behavior as POST, exposed for "click a link" use.
// =========================================================================
// Calls POST() directly with no args; POST takes no parameters so
// there's nothing to forward. Earlier draft synthesized a NextRequest
// to pass through — unnecessary churn that also pulled in an
// otherwise-unused NextRequest import (lint error).
export async function GET() {
  return POST();
}
