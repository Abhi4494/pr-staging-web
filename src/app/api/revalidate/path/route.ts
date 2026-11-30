// =========================================================================
// POST /api/revalidate/path — manual cache-bust for ANY page by its path.
// =========================================================================
//
// Why this exists (2026-05-20):
//   Real-world incident that motivated this route: a page is served via
//   Next.js ISR (page-level `export const revalidate` and/or
//   `unstable_cache`). If a backend API hiccups at the exact moment the
//   page (re)generates, the page renders WITHOUT that data — and that
//   dataless render gets cached and served to EVERY user until the next
//   natural revalidation. If the route has a long/no `revalidate`, the
//   bad render can stick effectively forever (until a redeploy).
//
//   `revalidatePath(path)` evicts the cached render for that route. The
//   NEXT request regenerates it from the backend (data now back) and the
//   fresh version is cached for all users. This route exposes that
//   primitive so ops can heal a stuck page on demand instead of waiting
//   for a TTL or shipping a deploy.
//
// Difference vs the other revalidate routes:
//   - /api/revalidate/authors  → revalidateTag (tagged unstable_cache)
//   - /api/revalidate/head-script → revalidateTag
//   - /api/revalidate/robots   → revalidatePath, but a SINGLE fixed path
//   - THIS route               → revalidatePath for an ARBITRARY caller-
//                                supplied path. The ~57 plain-axios read
//                                APIs in src/lib have NO cache tag, so the
//                                ONLY way to refresh their data is to
//                                revalidate the PAGE they render on. That
//                                is what this route is for.
//
// How it's invoked:
//   - Manually: /admin/revalidate → "Revalidate a page" section. Paste a
//     path (or click a preset route button) and hit the button.
//   - Programmatically: POST /api/revalidate/path with JSON body
//     `{ path: string, type?: "page" | "layout" }`.
//   - One-click link: GET /api/revalidate/path?path=/some-route — handy
//     for a "heal this page" link in Slack / the address bar.
//
// `path` semantics (Next.js `revalidatePath`):
//   - A concrete URL ("/blog/my-post")     → revalidates THAT one page.
//   - A dynamic route literal with `type`  → revalidates EVERY page that
//     matches it, e.g. revalidatePath("/blog/[slug]", "page") busts all
//     blog detail pages at once. Without `type`, Next.js treats the
//     string as a literal pathname.
//   - `type: "layout"` revalidates the segment AND everything nested
//     under it — use sparingly (broad blast radius / cache cost).
//
// Auth posture:
//   No auth check today — mirrors /api/revalidate/{authors,robots}. The
//   parent admin page (/admin/revalidate) is host-gated to localhost /
//   *.vercel.app, but this RAW API route is reachable on any host. Before
//   production exposure, gate it (cookie+role / shared secret / IP
//   allowlist) — see the TODO(security) block below. This is the
//   highest-risk of the revalidate routes because the caller picks the
//   path: an attacker could cheaply force-regenerate every page (cache
//   stampede / backend load). Lock it down before the public hostname.

import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { checkRevalidateToken } from "@/lib/admin/revalidate-token";

// Allowed `type` values per the Next.js `revalidatePath` contract.
// `undefined` (omitted) = treat `path` as a literal pathname.
type RevalidateType = "page" | "layout";

// Narrow caller input → RevalidateType. Anything else (including the
// common typo "Page"/"LAYOUT") is rejected so we never pass garbage into
// revalidatePath's second arg.
function isRevalidateType(t: unknown): t is RevalidateType {
  return t === "page" || t === "layout";
}

// Basic path hygiene. We do NOT try to validate the path against the real
// route table (Next.js has no public API for that, and a "wrong" path is
// harmless — it just revalidates nothing). We enforce that it's a non-empty
// string beginning with "/" so an obvious mistake (empty box, a full URL
// with protocol) fails fast with a clear message instead of silently
// no-op'ing.
//
// Also reject characters that can never appear in a real Next.js path
// (quotes/braces) — real incident 2026-09-18: an external caller's `path`
// value was an entire stringified row (`"/resource-center/x', 'url_status':
// 'VALID', ...`) instead of just the URL, because whatever generated it
// concatenated a dict/object instead of extracting the url field. Without
// this check that garbage sailed through into revalidatePath(), which then
// failed deep inside Next's incremental cache with a cryptic ENOENT — the
// intended page was silently never revalidated. Now the bad caller gets an
// immediate, clear 400 instead.
function isValidPath(p: unknown): p is string {
  if (typeof p !== "string" || p.length === 0 || !p.startsWith("/")) {
    return false;
  }
  return !/['"{}]/.test(p);
}

// =========================================================================
// Core revalidation — shared by POST and GET so behavior is single-source.
// =========================================================================
function revalidate(path: string, type?: RevalidateType) {
  // revalidatePath returns void; it marks the route's cached render stale.
  // The next request to `path` regenerates from the backend.
  if (type) {
    revalidatePath(path, type);
  } else {
    revalidatePath(path);
  }
}

// =========================================================================
// POST handler — body shape: { path: string, type?: "page" | "layout" }
// =========================================================================
export async function POST(request: NextRequest) {
  // SECURITY (2026-07-07): token gate — this is the riskiest revalidate
  // route (caller picks the path), so it must be authorised on prod. When
  // REVALIDATE_TOKEN is set, the caller supplies it via the
  // `x-revalidate-token` header or `?token=`; otherwise open on
  // local/staging. See src/lib/admin/revalidate-token.ts.
  const denied = checkRevalidateToken(request);
  if (denied) return denied;

  // Parse body. `request.json()` throws on empty/non-JSON body — wrap so
  // a malformed request yields a clean 400 instead of a 500.
  let body: { path?: unknown; type?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  if (!isValidPath(body.path)) {
    return NextResponse.json(
      {
        revalidated: false,
        error:
          "Missing or invalid `path`. Provide an absolute path starting with '/' and containing no quote/brace characters (e.g. \"/blogs\" or \"/blog/my-post\") — got: " +
          JSON.stringify(body.path),
      },
      { status: 400 },
    );
  }

  // `type` is optional. If provided but not a known value, reject rather
  // than silently dropping it — the caller clearly intended a scoped
  // revalidation and a typo'd type would quietly change the semantics.
  let type: RevalidateType | undefined;
  if (body.type !== undefined) {
    if (!isRevalidateType(body.type)) {
      return NextResponse.json(
        {
          revalidated: false,
          error: 'Invalid `type`. Must be "page" or "layout" when provided.',
        },
        { status: 400 },
      );
    }
    type = body.type;
  }

  try {
    revalidate(body.path, type);
    return NextResponse.json({
      revalidated: true,
      timestamp: new Date().toISOString(),
      path: body.path,
      type: type ?? null,
    });
  } catch (err) {
    // revalidatePath is not known to throw in current Next.js, but
    // defensive handling is cheap and avoids a silent failure if the
    // internals change in a future minor.
    console.error("[revalidate/path] failed:", body.path, type, err);
    return NextResponse.json(
      {
        revalidated: false,
        path: body.path,
        type: type ?? null,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    );
  }
}

// =========================================================================
// GET handler — query params: ?path=/some-route&type=page
// =========================================================================
// Convenience for one-click "heal this page" links (Slack / address bar).
// Mirrors POST's validation. `type` is optional; an invalid `type` is
// ignored here (rather than 400'd) because a hand-typed URL is the most
// likely source and a forgiving GET is friendlier for that use case —
// the literal-path revalidation still runs.
export async function GET(request: NextRequest) {
  // Same token gate as POST — a one-click GET link is still a real
  // revalidation trigger and must be authorised on prod.
  const denied = checkRevalidateToken(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path");
  const rawType = searchParams.get("type");

  if (!isValidPath(path)) {
    return NextResponse.json(
      {
        revalidated: false,
        error:
          "Missing or invalid `path` query param. Example: /api/revalidate/path?path=/blogs",
      },
      { status: 400 },
    );
  }

  const type = isRevalidateType(rawType) ? rawType : undefined;

  try {
    revalidate(path, type);
    return NextResponse.json({
      revalidated: true,
      timestamp: new Date().toISOString(),
      path,
      type: type ?? null,
    });
  } catch (err) {
    console.error("[revalidate/path] (GET) failed:", path, type, err);
    return NextResponse.json(
      {
        revalidated: false,
        path,
        type: type ?? null,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    );
  }
}
