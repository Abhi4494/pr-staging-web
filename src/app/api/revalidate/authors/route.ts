// =========================================================================
// POST /api/revalidate/authors — manual cache-bust for the Author Module.
// =========================================================================
//
// Why this exists (2026-04-28):
//   The author endpoints (POST author/details, POST report/{mrr|pcr}/
//   report-authors) are wrapped in `createCachedHandler` with a 5-minute
//   `unstable_cache` TTL. Editorial team needs a way to push bio updates
//   live faster than that, AND QA needs a way to evict stale dev caches
//   while running through the test plan in
//   `dummy/docs/author-detail-page-test-cases.md` (D-13 — concurrent /
//   cache regression).
//
//   This route calls `revalidateTag()` for the three author cache tags.
//   On the next request to any author surface, Next.js sees the tag was
//   bumped, skips the cache, and re-fetches from the backend.
//
// How it's invoked:
//   - Programmatically: `POST /api/revalidate/authors` with optional JSON
//     body `{ tags?: string[] }` to scope which tags get bumped (default:
//     all three).
//   - Manually: visit `/admin/revalidate-authors` and click the button
//     — that page just POSTs here.
//
// Auth posture:
//   No auth check today. The route is intended to live behind an admin
//   gate (cookie / IP allowlist / middleware) before going to production.
//   See the `// TODO(security)` block below for the gating plan.
//
// Why GET is also handled:
//   Convenience for "click a link in Slack to bust cache". GET defaults
//   to revalidating ALL three tags. POST exposes the body shape for
//   selective bumps.

import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { checkRevalidateToken } from "@/lib/admin/revalidate-token";

// Tag list MUST mirror the strings used in `src/lib/author/api.ts`
// (`createCachedHandler` `tags` option). If those change, update both
// places — there's no shared constant today because the tags are
// inlined per-handler at the call site.
const AUTHOR_TAGS = [
  "author-details",
  "mcr-report-authors",
  "pcr-report-authors",
] as const;

type AuthorTag = (typeof AUTHOR_TAGS)[number];

// Narrow `unknown` → AuthorTag with a runtime check so a malformed
// client request can't trick us into calling revalidateTag with garbage.
function isAuthorTag(t: unknown): t is AuthorTag {
  return typeof t === "string" && (AUTHOR_TAGS as readonly string[]).includes(t);
}

// =========================================================================
// POST handler — body shape: { tags?: string[] }
// =========================================================================
export async function POST(request: NextRequest) {
  // SECURITY (2026-07-07): token gate (REVALIDATE_TOKEN via
  // `x-revalidate-token` header / `?token=`; open when unset). The GET
  // handler below funnels through here with the caller's headers/url
  // intact, so this single check covers both verbs.
  // See src/lib/admin/revalidate-token.ts.
  const denied = checkRevalidateToken(request);
  if (denied) return denied;

  // Parse body. `request.json()` throws on empty body — wrap so an empty
  // POST still works (defaults to revalidating all tags).
  let body: { tags?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    // Empty body / non-JSON — treat as "revalidate everything".
    body = {};
  }

  // Determine which tags to bump.
  // Default: all three. If `tags` array is provided, filter to known tags.
  let tagsToRevalidate: AuthorTag[];
  if (Array.isArray(body.tags) && body.tags.length > 0) {
    tagsToRevalidate = body.tags.filter(isAuthorTag);
    // If caller passed only invalid tags, fail fast with a 400 so they
    // know nothing happened. Empty list after filter = caller error.
    if (tagsToRevalidate.length === 0) {
      return NextResponse.json(
        {
          revalidated: false,
          error: "No valid tags provided.",
          validTags: AUTHOR_TAGS,
        },
        { status: 400 },
      );
    }
  } else {
    // No tags array → revalidate all known author tags.
    tagsToRevalidate = [...AUTHOR_TAGS];
  }

  // Bump each tag. revalidateTag is sync-ish (returns void, marks cache
  // entries stale). Loop with try/catch in case Next.js ever throws on
  // an unknown tag — currently it doesn't, but defensive logging is
  // cheap and saves a 500 if internals change.
  const results: { tag: AuthorTag; ok: boolean; error?: string }[] = [];
  for (const tag of tagsToRevalidate) {
    try {
      revalidateTag(tag);
      results.push({ tag, ok: true });
    } catch (err) {
      console.error("[revalidate/authors] failed for tag:", tag, err);
      results.push({
        tag,
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  return NextResponse.json({
    revalidated: results.every((r) => r.ok),
    timestamp: new Date().toISOString(),
    results,
  });
}

// =========================================================================
// GET handler — no body, revalidates ALL tags. Useful for one-click
// "bust cache" links from Slack / browser address bar.
// =========================================================================
export async function GET(request: NextRequest) {
  // Reuse POST logic by calling the same code path with an empty body.
  // Constructing a synthetic Request keeps the implementation single-source.
  const synthetic = new NextRequest(request.url, {
    method: "POST",
    headers: request.headers,
  });
  return POST(synthetic);
}
