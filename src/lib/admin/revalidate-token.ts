// =========================================================================
// Shared token gate for the /api/revalidate/* route handlers.
// =========================================================================
//
// Why this exists (2026-07-07):
//   The four revalidate routes (path, authors, head-script, robots)
//   shipped UNGATED — each carried a `// TODO(security)` note that was
//   never implemented, so on the production hostname anyone could POST
//   to them and force cache eviction (cache-stampede / backend-load
//   DoS). This helper closes that hole with ONE rule shared by all four,
//   reusing the exact pattern already proven by the redirect-purge gate
//   in `src/middleware.ts` (same `REVALIDATE_TOKEN` env var, same
//   `x-revalidate-token` header / `?token=` query accessor).
//
// The rule:
//   - REVALIDATE_TOKEN set (production)  → caller MUST supply the token
//     via the `x-revalidate-token` header OR a `?token=` query param;
//     a mismatch/absence is rejected with 401.
//   - REVALIDATE_TOKEN unset (local / staging / preview) → gate is OPEN,
//     preserving the permissive posture these routes shipped with so
//     local dev and Vercel previews keep working without extra config.
//     (Set the token in the prod env to actually enforce the gate.)
//
// Who calls the gated routes:
//   The external "Project Admin" tool drives these SERVER-TO-SERVER with
//   the token in the `x-revalidate-token` header — the secret stays off
//   the browser, and server-to-server calls sidestep CORS entirely.
//
// Usage in a handler:
//   const denied = checkRevalidateToken(request);
//   if (denied) return denied;   // 401 short-circuit
//   ...proceed with revalidatePath / revalidateTag...

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Validate the revalidate token on an incoming request.
 *
 * @returns a 401 `NextResponse` when a token is configured but the
 *          caller's token is missing/wrong (handler should return it
 *          verbatim to short-circuit), or `null` when the caller is
 *          authorised OR no token is configured (open posture).
 */
export function checkRevalidateToken(request: NextRequest): NextResponse | null {
  const secret = process.env.REVALIDATE_TOKEN;

  // No secret configured → open. Matches the middleware redirect-purge
  // gate and the historical behaviour of these routes on local/staging.
  if (!secret) return null;

  // Accept the token from EITHER the header (server-to-server, preferred)
  // or a `?token=` query param (one-click links) — same as middleware.
  const token =
    request.nextUrl.searchParams.get("token") ||
    request.headers.get("x-revalidate-token");

  if (token !== secret) {
    // 401 (not 404) — these are API routes, not user-facing pages, and a
    // clear "unauthorized" helps the admin tool surface a useful error.
    return NextResponse.json(
      { revalidated: false, error: "Unauthorized (bad or missing revalidate token)." },
      { status: 401 },
    );
  }

  // Token matched → authorised.
  return null;
}
