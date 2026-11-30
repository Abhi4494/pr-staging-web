// =========================================================================
// POST /api/revalidate/robots — manual cache-bust for /robots.txt.
// =========================================================================
//
// Why this exists (2026-05-12):
//   The /robots.txt route (`src/app/(site)/(public)/robots.txt/route.ts`)
//   reads the admin-panel RobotFile URL via `fetchHeadScript()` and then
//   fetches the actual robots content from
//   `${NEXT_PUBLIC_ADMIN_BASE_URL}/${robotFileUrl}`. Both layers can
//   sit behind Next.js's data cache (the inner native `fetch()` call)
//   or behind the static-render cache for the route handler itself.
//
//   SEO needs a way to push a robots.txt change live immediately — e.g.
//   adding a disallow rule before a launch, fixing a sitemap URL,
//   unblocking a previously-disallowed path. Waiting for the natural
//   TTL (or full deploy) is too slow for those cases.
//
//   This route calls `revalidatePath("/robots.txt")` so the next request
//   re-runs the GET handler, re-fetches the admin RobotFile URL, and
//   re-pulls the file content from the admin base URL.
//
// How it's invoked:
//   - Programmatically: `POST /api/revalidate/robots` (no body needed).
//   - Manually: visit `/admin/revalidate` and click the
//     "Revalidate robots.txt" button in the Robots.txt section.
//
// Auth posture:
//   No auth check today. Mirrors the posture of
//   `/api/revalidate/authors/route.ts` — the parent admin page
//   `/admin/revalidate` is host-gated to localhost / *.vercel.app so
//   production visitors get a 404 instead of the button. Before this
//   route can be safely exposed on the public hostname, add the same
//   gating as TODO(security) in the authors route (cookie/role check,
//   shared secret, or middleware IP allowlist).
//
// Why GET is also handled:
//   Same reason as the authors route — convenience for "click a link
//   in Slack to bust the robots cache". GET takes no body and just
//   triggers the same revalidate call as POST.
//
// Why revalidatePath (not revalidateTag):
//   The robots.txt route does NOT use `createCachedHandler` /
//   `unstable_cache` with a tag — it uses axios for the SEO metadata
//   call (not Next.js's tagged fetch cache) and a plain native fetch
//   for the file content. There's no tag to bump, so path-level
//   revalidation is the correct primitive. `revalidatePath("/robots.txt")`
//   marks the route's render output stale; on the next hit Next.js
//   re-runs the handler from scratch.

import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { checkRevalidateToken } from "@/lib/admin/revalidate-token";

// The single path this route revalidates. Kept as a const so a future
// "also revalidate /sitemap.xml" expansion is a one-line change.
const ROBOTS_PATH = "/robots.txt";

// =========================================================================
// POST handler — takes no body, revalidates /robots.txt.
// =========================================================================
// Note: the revalidate operation itself has no inputs (single fixed
// path, no body). The `request` param exists ONLY so the token gate can
// read the `x-revalidate-token` header / `?token=` query — it IS used
// (passed to checkRevalidateToken) so the repo's
// `@typescript-eslint/no-unused-vars` rule stays happy.
export async function POST(request: NextRequest) {
  // SECURITY (2026-07-07): token gate (REVALIDATE_TOKEN via
  // `x-revalidate-token` header / `?token=`; open when unset).
  // See src/lib/admin/revalidate-token.ts.
  const denied = checkRevalidateToken(request);
  if (denied) return denied;

  // Wrap in try/catch so an unexpected internal failure surfaces as a
  // 500 with a JSON body the client can render, rather than the
  // Next.js error overlay / generic HTML 500 page.
  try {
    // revalidatePath returns void. It marks the route's render output
    // stale; the next request to /robots.txt re-runs the GET handler.
    revalidatePath(ROBOTS_PATH);

    return NextResponse.json({
      revalidated: true,
      timestamp: new Date().toISOString(),
      path: ROBOTS_PATH,
    });
  } catch (err) {
    // revalidatePath is not known to throw in current Next.js, but
    // defensive logging is cheap and saves a silent failure if the
    // internals change in a future minor.
    console.error("[revalidate/robots] failed:", err);
    return NextResponse.json(
      {
        revalidated: false,
        path: ROBOTS_PATH,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    );
  }
}

// =========================================================================
// GET handler — same behavior as POST, exposed for "click a link" use.
// =========================================================================
// Forwards the request to POST so the token gate sees the same
// headers / query (the `request` is needed only for that gate).
export async function GET(request: NextRequest) {
  return POST(request);
}
