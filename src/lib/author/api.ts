/**
 * Author domain API handlers.
 *
 * Contains three endpoints:
 *   - POST report/mrr/report-authors   (authors for a given MCR report)
 *   - POST report/pcr/report-authors   (authors for a given PCR report)
 *   - POST author/details              (full author profile by slug)
 *
 * Design notes
 * ------------
 * - Uses Axios (`prLocalClientApi`) to stay consistent with the rest of
 *   the codebase. Axios does NOT participate in Next.js's fetch-based
 *   Data Cache, so we manually wrap each raw fetcher in `createCachedHandler`
 *   (which composes `unstable_cache` for cross-request ISR + `React.cache()`
 *   for per-render dedup). See `src/lib/common/createCachedHandler.ts`.
 *
 * - Status-code handling is driven by the API ENVELOPE
 *   (`{ statusCode, message, data }`), not the HTTP status, because the
 *   backend returns 200 HTTP for every path and encodes the real outcome
 *   inside `statusCode`.
 *     * 200 + non-empty `data` → returns the full envelope (caller reads `.data`)
 *     * 404 ("Report/Author not found") → returns `null`
 *     * 502 / other statusCodes / network / abort → returns `null`
 *
 * - All public handlers return `null` on ANY failure path. Callers can
 *   safely `const x = await fetchX(...); if (!x) return <Fallback/>;`
 *
 * - EXCEPTION (2026-09-08): `fetchAuthorDetails` (POST author/details) no
 *   longer collapses EVERY failure to `null`. A transient failure (no HTTP
 *   response at all, or a 5xx) now throws a plain Error instead, so the
 *   consuming page's `notFound()` is skipped in favor of the nearest
 *   error.tsx boundary. Genuine backend-confirmed absence (404 envelope /
 *   other statusCode / malformed-but-answered envelope) still returns
 *   `null` exactly as documented above. See the comment on
 *   `fetchAuthorDetailsRaw` below for the full rationale. Every OTHER
 *   handler in this file (report-authors mapping fetchers) is unchanged
 *   and keeps the blanket null-on-any-failure contract described above.
 */

// Axios instance pre-configured with base URL + x-auth-token header.
import prLocalClientApi from "../axios/prLocalClientApi";
// Shared template: unstable_cache (cross-request) + React.cache (per-render).
import { createCachedHandler } from "../common/createCachedHandler";
// 2026-09-08: used ONLY by fetchAuthorDetailsRaw below (see its comment) —
// every other handler in this file keeps the original "collapse everything
// to null" contract untouched.
import { isTransientApiError } from "@/utils/apiErrorClassification";

// ---- Cache durations ----------------------------------------------------
// Authors data is near-static (editorial content); cache aggressively.
//
// 2026-04-28: dropped from 1 hour → 5 minutes so editorial team can
// preview backend updates faster. The external Project Admin tool's
// Revalidate panel (calls POST /api/revalidate/authors) clears the tag on
// demand for cases where 5 minutes is still too long.
//
// Old (1 hour) values preserved per the "never delete old code" rule:
// const REPORT_AUTHORS_TTL = 3600;
// const AUTHOR_DETAILS_TTL = 3600;
//
// 5 min for report→authors mapping.
const REPORT_AUTHORS_TTL = 300;
// 5 min for per-author profile (bio/image updates).
const AUTHOR_DETAILS_TTL = 300;

// Minimal shape of the API envelope the backend returns.
// `data` is deliberately `unknown` here — callers narrow it themselves.
type ApiEnvelope = {
  statusCode?: number;
  message?: string;
  data?: unknown;
};

// =========================================================================
// Author shape — single source of truth, exported so UI wrappers
// (AuthorsSection, WrittenBySection, /author/[slug] page) can import it
// instead of re-declaring fields. Mirrors the SUMMARY shape returned by
// `report-authors` endpoints. The richer shape returned by `author/details`
// (description HTML, areas_of_expertise, past_experience, education, SEO meta)
// is intentionally NOT modeled here — that lives close to the detail page
// once we build it.
// -------------------------------------------------------------------------
// Why nullable on slug/designation/profile_image/linkedin_url:
//   The backend genuinely sends `null` for some authors (legacy entries).
//   Callers MUST guard:
//     - `author_slug: null` → render card without a profile link
//     - `profile_image: null` → AuthorCard's <ImageComp> falls back to
//       /generic_user_icon.webp via `fallbackSrc`
//     - `linkedin_url: null` → AuthorCard hides the LinkedIn icon
//     - `designation: null` → render an empty/placeholder string in the UI
export type Author = {
  id: number;
  author_name: string;
  author_slug: string | null;
  short_description: string;
  designation: string | null;
  profile_image: string | null;
  linkedin_url: string | null;
};

// =========================================================================
// hasPublicProfile — display-eligibility predicate
// =========================================================================
// Editorial rule (set by user 2026-04-25): an author is shown ON ANY UI
// SURFACE (AuthorsSection card, WrittenBySection byline pill, future
// /author/[slug] page link, JSON-LD `author` array) only when BOTH:
//   - `author_slug`  → non-null, non-empty (so the card can link to the
//                      author detail page; no slug = orphan card)
//   - `linkedin_url` → non-null, non-empty (so the LinkedIn icon has a
//                      target; the rule is "verified profile or hide")
//
// Why both, not either:
//   The author detail page + LinkedIn together establish the trust signal
//   the module is built for (E-E-A-T). An author missing one of them is
//   a half-built profile and should stay hidden until completed in admin,
//   rather than rendering a partial card with broken/missing CTAs.
//
// Where to apply:
//   Call this once at the data boundary (server layout / page) right
//   after `fetchMCRReportAuthors` / `fetchPCReportAuthors`, then pass the
//   FILTERED array down to wrappers. Wrappers don't re-filter — single
//   source of truth.
//
// Behavior on empty backend strings:
//   The backend occasionally sends "" instead of null. Treat both as
//   missing. The `!!str?.trim()` guard handles null, undefined, empty
//   string, and whitespace-only strings uniformly.
export function hasPublicProfile(author: Author): boolean {
  // 2026-06-05 rollback note: the more defensive `unknown` predicate was
  // intentionally commented out for now so this guard matches the previous
  // code path exactly.
  // export function hasPublicProfile(author: unknown): author is Author {
  //   if (!author || typeof author !== "object") return false;
  //
  //   const maybeAuthor = author as Partial<Author>;
  //   return (
  //     typeof maybeAuthor.author_slug === "string" &&
  //     maybeAuthor.author_slug.trim().length > 0 &&
  //     typeof maybeAuthor.linkedin_url === "string" &&
  //     maybeAuthor.linkedin_url.trim().length > 0
  //   );
  // }
  // Crash-hardening (2026-07-29): a null/undefined (or non-object) element in
  // the authors array — the backend can send `data: [null]` or a partially
  // malformed record — would make `author.author_slug` throw ("Cannot read
  // properties of null") because the `?.` sits on `author_slug`, NOT on
  // `author`. Every RD page (reports / cost-analysis / production-cost-report-
  // store / resource-center, EN + localized) filters authors through this
  // predicate inside the async SERVER render, so an unguarded throw here is a
  // hard 500 on the whole page. Treat any non-object element as "no public
  // profile" (filtered out). This does NOT resurrect the rolled-back `unknown`
  // type-guard above; the happy path (real author objects) is byte-identical.
  if (!author || typeof author !== "object") return false;
  return !!author.author_slug?.trim() && !!author.linkedin_url?.trim();
}

// =========================================================================
// Shared helper: low-level "report authors" POST + envelope validation.
// =========================================================================
// Both MCR (`report/mrr/report-authors`) and PCR (`report/pcr/report-authors`)
// share identical contract:
//   - request body:  { url: "<report-slug>" }
//   - 200 envelope:  { statusCode: 200, data: Author[] }
//   - 404 envelope:  { statusCode: 404, message: "Report not found" }
//   - failure:       axios throw / non-200 HTTP / parse error → null
// Extracting into a helper keeps MCR and PCR paths in lock-step.
async function postReportAuthors(
  // Fully-qualified endpoint path, e.g. "report/mrr/report-authors".
  endpoint: string,
  // Report slug sent in the JSON body.
  url: string,
  // Log-label prefix so errors stay identifiable per-caller.
  label: string
): Promise<ApiEnvelope | null> {
  try {
    // POST via the shared Axios client (sets Content-Type + x-auth-token).
    const res = await prLocalClientApi.post(endpoint, { url });

    // Axios only reaches here on a 2xx (by default) — but be defensive and
    // verify both the HTTP status and the envelope statusCode explicitly.
    const envelope = res?.data as ApiEnvelope | undefined;

    // Only 200 HTTP + 200 envelope + non-empty `data` ARRAY counts as success.
    // 404 ("Report not found"), other statusCodes, empty arrays → null.
    if (
      res?.status === 200 &&
      envelope?.statusCode === 200 &&
      Array.isArray(envelope?.data) &&
      envelope.data.length > 0
    ) {
      return envelope;
    }

    return null;
  } catch (err) {
    // Axios throws on non-2xx HTTP, network errors, DNS issues, aborts, etc.
    // Swallow + log; never let API failures crash the render tree.
    console.log(`[${label}]`, err);
    return null;
  }
}

// =========================================================================
// 1) fetchMCRReportAuthors — POST report/mrr/report-authors
// =========================================================================
// Raw fetcher (no caching). Takes the report slug directly.
async function fetchMCRReportAuthorsRaw(
  url: string
): Promise<ApiEnvelope | null> {
  // Guard: `url` is required by the backend contract.
  // Short-circuit with null to avoid a wasted network round-trip.
  if (!url || !url.trim()) {
    console.log("[fetchMCRReportAuthors] missing or invalid `url`");
    return null;
  }

  // Delegate to the shared POST+envelope helper.
  return postReportAuthors(
    "report/mrr/report-authors",
    url.trim(),
    "fetchMCRReportAuthors"
  );
}

/**
 * MCR report → list of authors. Usage:
 *   const envelope = await fetchMCRReportAuthors("1243-whey-...");
 *   const authors  = envelope?.data ?? [];
 *
 * Returns `null` on any failure (missing url, 404, 502, network, etc.).
 * Cached for REPORT_AUTHORS_TTL seconds; invalidate with
 *   `revalidateTag("mcr-report-authors")` from a route handler.
 */
export const fetchMCRReportAuthors = createCachedHandler(
  fetchMCRReportAuthorsRaw,
  {
    keyPrefix: "mcr-report-authors",
    revalidate: REPORT_AUTHORS_TTL,
    tags: ["mcr-report-authors"],
  }
);

// =========================================================================
// 2) fetchPCReportAuthors — POST report/pcr/report-authors
// =========================================================================
// PCR (Production Cost Report) counterpart to the MCR authors endpoint.
// Same envelope contract, separate cache namespace/tag so revalidation
// can target MCR and PCR independently.
async function fetchPCReportAuthorsRaw(
  url: string
): Promise<ApiEnvelope | null> {
  // Guard: `url` required.
  if (!url || !url.trim()) {
    console.log("[fetchPCReportAuthors] missing or invalid `url`");
    return null;
  }

  return postReportAuthors(
    "report/pcr/report-authors",
    url.trim(),
    "fetchPCReportAuthors"
  );
}

/**
 * PCR report → list of authors. Usage:
 *   const envelope = await fetchPCReportAuthors("ammonium-oxide-...");
 *   const authors  = envelope?.data ?? [];
 *
 * Returns `null` on any failure (missing url, 404, 502, network, etc.).
 * Cached for REPORT_AUTHORS_TTL seconds; invalidate with
 *   `revalidateTag("pcr-report-authors")`.
 */
export const fetchPCReportAuthors = createCachedHandler(
  fetchPCReportAuthorsRaw,
  {
    keyPrefix: "pcr-report-authors",
    revalidate: REPORT_AUTHORS_TTL,
    tags: ["pcr-report-authors"],
  }
);

// =========================================================================
// 2b) fetchPCRProductAuthors — POST product/production-cost-report/authors
// =========================================================================
// PCR PRODUCT-page counterpart (2026-06-04). Distinct from the PCR REPORT
// authors endpoint (`report/pcr/report-authors`, used by
// /cost-analysis/[slug]): this one is keyed off the PRODUCT page
// (/production-cost-report-store/[slug]) and hits the product authors route.
//
// Identical envelope contract to the report-authors endpoints:
//   - request body:  { url: "<product-slug>" }   (e.g. { url: "1-3-butadiene" })
//   - 200 envelope:  { statusCode: 200, data: Author[] }
//   - 404 envelope:  { statusCode: 404, message: "..." }
//   - failure:       axios throw / non-200 HTTP / parse error → null
// So it reuses the same `postReportAuthors` helper — only the endpoint and
// cache namespace/tag differ, keeping the PCR-product path in lock-step with
// the MCR + PCR-report variants.
async function fetchPCRProductAuthorsRaw(
  url: string
): Promise<ApiEnvelope | null> {
  // Guard: `url` required by the backend contract; short-circuit to avoid a
  // wasted network round-trip on a missing/blank slug.
  if (!url || !url.trim()) {
    console.log("[fetchPCRProductAuthors] missing or invalid `url`");
    return null;
  }

  return postReportAuthors(
    "product/production-cost-report/authors",
    url.trim(),
    "fetchPCRProductAuthors"
  );
}

/**
 * PCR product → list of authors. Usage:
 *   const envelope = await fetchPCRProductAuthors("1-3-butadiene");
 *   const authors  = envelope?.data ?? [];
 *
 * Returns `null` on any failure (missing url, 404, 502, network, etc.).
 * Cached for REPORT_AUTHORS_TTL seconds; invalidate with
 *   `revalidateTag("pcr-product-authors")`.
 */
export const fetchPCRProductAuthors = createCachedHandler(
  fetchPCRProductAuthorsRaw,
  {
    keyPrefix: "pcr-product-authors",
    revalidate: REPORT_AUTHORS_TTL,
    tags: ["pcr-product-authors"],
  }
);

// =========================================================================
// 2c) fetchPriceTrendProductAuthors — POST product/price-trend/authors
// =========================================================================
// Price-trend PRODUCT-page counterpart (2026-06-04). Used by
// /resource-center/[slug] and intentionally mirrors the PCR-product handler
// above: same request body, same fail-soft envelope contract, separate cache
// namespace/tag so editorial revalidation can target price-trend authors alone.
async function fetchPriceTrendProductAuthorsRaw(
  url: string
): Promise<ApiEnvelope | null> {
  // Guard: `url` is required by the backend contract; short-circuit to avoid a
  // wasted request and keep the route renderable when the slug is blank.
  if (!url || !url.trim()) {
    console.log("[fetchPriceTrendProductAuthors] missing or invalid `url`");
    return null;
  }

  return postReportAuthors(
    "product/price-trend/authors",
    url.trim(),
    "fetchPriceTrendProductAuthors"
  );
}

/**
 * Price-trend product → list of authors. Usage:
 *   const envelope = await fetchPriceTrendProductAuthors("acetone-price-trends");
 *   const authors  = envelope?.data ?? [];
 *
 * Returns `null` on any failure (missing url, 404, 502, network, malformed
 * envelope, empty data, etc.). Cached for REPORT_AUTHORS_TTL seconds;
 * invalidate with `revalidateTag("price-trend-product-authors")`.
 */
export const fetchPriceTrendProductAuthors = createCachedHandler(
  fetchPriceTrendProductAuthorsRaw,
  {
    keyPrefix: "price-trend-product-authors",
    revalidate: REPORT_AUTHORS_TTL,
    tags: ["price-trend-product-authors"],
  }
);

// =========================================================================
// 2d) fetchNewsArticleAuthors — POST master/news-and-articles/authors
// =========================================================================
// News & Articles DETAIL-page counterpart (2026-06-19, user request). Used by
// /news-and-articles/[slug] and mirrors the report/product authors handlers
// above 1:1: same `{ url: "<article-slug>" }` request body, same envelope
// contract, same fail-soft `null` posture — only the endpoint and cache
// namespace/tag differ so editorial revalidation can target news authors alone.
async function fetchNewsArticleAuthorsRaw(
  url: string
): Promise<ApiEnvelope | null> {
  // Guard: `url` is required by the backend contract; short-circuit to avoid a
  // wasted request and keep the route renderable when the slug is blank.
  if (!url || !url.trim()) {
    console.log("[fetchNewsArticleAuthors] missing or invalid `url`");
    return null;
  }

  return postReportAuthors(
    "master/news-and-articles/authors",
    url.trim(),
    "fetchNewsArticleAuthors"
  );
}

/**
 * News article → list of authors. Usage:
 *   const envelope = await fetchNewsArticleAuthors("agriculture-raised");
 *   const authors  = envelope?.data ?? [];
 *
 * Returns `null` on any failure (missing url, 404, 502, network, malformed
 * envelope, empty data, etc.). Cached for REPORT_AUTHORS_TTL seconds;
 * invalidate with `revalidateTag("news-article-authors")`.
 */
export const fetchNewsArticleAuthors = createCachedHandler(
  fetchNewsArticleAuthorsRaw,
  {
    keyPrefix: "news-article-authors",
    revalidate: REPORT_AUTHORS_TTL,
    tags: ["news-article-authors"],
  }
);

// =========================================================================
// 2e) fetchBlogAuthors — GET master/blog/authors/<slug>
// =========================================================================
// Blog DETAIL-page counterpart (2026-06-19, user request). Unlike every
// handler above (POST with a `{ url: slug }` BODY), the blog authors endpoint
// is a GET with the slug in the URL PATH — matching the existing blog detail
// fetcher `fetchBlogDetails` (`GET master/blog/view/<slug>`). So it can't reuse
// the shared `postReportAuthors` helper; it has its own GET fetcher below.
//
// Envelope contract is otherwise identical to the report/product handlers:
//   - 200 envelope:  { statusCode: 200, data: Author[] }   → return envelope
//   - 404 / other / empty array / network / parse error    → null
async function fetchBlogAuthorsRaw(
  slug: string
): Promise<ApiEnvelope | null> {
  // Guard: `slug` is required by the backend contract; short-circuit to avoid a
  // wasted request and keep the route renderable when the slug is blank.
  if (!slug || !slug.trim()) {
    console.log("[fetchBlogAuthors] missing or invalid `slug`");
    return null;
  }

  try {
    // GET with the slug as a path segment (encodeURIComponent guards against
    // any stray characters in the slug). Mirrors `fetchBlogDetails`.
    const res = await prLocalClientApi.get(
      `master/blog/authors/${encodeURIComponent(slug.trim())}`
    );

    const envelope = res?.data as ApiEnvelope | undefined;

    // Only 200 HTTP + 200 envelope + non-empty `data` ARRAY counts as success.
    if (
      res?.status === 200 &&
      envelope?.statusCode === 200 &&
      Array.isArray(envelope?.data) &&
      envelope.data.length > 0
    ) {
      return envelope;
    }

    return null;
  } catch (err) {
    // Axios throws on non-2xx HTTP, network errors, aborts, etc. Swallow + log;
    // never let an authors-API failure crash the blog render tree.
    console.log("[fetchBlogAuthors]", err);
    return null;
  }
}

/**
 * Blog → list of authors. Usage:
 *   const envelope = await fetchBlogAuthors("salicylic-acids-...");
 *   const authors  = envelope?.data ?? [];
 *
 * Returns `null` on any failure (missing slug, 404, 502, network, malformed
 * envelope, empty data, etc.). Cached for REPORT_AUTHORS_TTL seconds;
 * invalidate with `revalidateTag("blog-authors")`.
 */
export const fetchBlogAuthors = createCachedHandler(fetchBlogAuthorsRaw, {
  keyPrefix: "blog-authors",
  revalidate: REPORT_AUTHORS_TTL,
  tags: ["blog-authors"],
});

// =========================================================================
// 3) fetchAuthorDetails — POST author/details
// =========================================================================
// Raw fetcher. `data` here is an OBJECT (not an array), so validation
// differs slightly from the report-authors variants.
//
// 2026-09-08: this handler used to be a blanket "collapse EVERY failure to
// null" contract (see the module doc comment at the top of this file, and
// the OLD catch block preserved below) — genuine backend "Author not
// found" (404 envelope), a malformed/empty envelope, a 502, and a bare
// network drop/timeout all fell through to the same `return null`, which
// the page (`/author/[slug]/page.tsx`) then turned into `notFound()`. That
// meant a REAL author slug hit by a slow/erroring backend rendered the
// same hard 404 as a slug that never existed.
//
// Split below: genuine backend-confirmed absence (404 envelope / other
// non-200 statusCode / malformed-but-answered envelope) still collapses to
// `null` exactly as documented — the page's `if (!envelope) notFound()`
// stays correct for those. Only the TRANSIENT case (no HTTP response at
// all, or a 5xx) now throws a plain Error instead, so the page lets it
// propagate to the nearest error.tsx boundary ("Something went wrong")
// rather than rendering a false 404.
async function fetchAuthorDetailsRaw(
  slug: string
): Promise<ApiEnvelope | null> {
  // Guard: `slug` is required.
  if (!slug || !slug.trim()) {
    console.log("[fetchAuthorDetails] missing or invalid `slug`");
    return null;
  }

  try {
    // POST slug to author/details via the shared Axios client.
    const res = await prLocalClientApi.post("author/details", {
      slug: slug.trim(),
    });

    const envelope = res?.data as ApiEnvelope | undefined;

    // Success: 200 HTTP + 200 envelope + truthy non-array `data` object.
    if (
      res?.status === 200 &&
      envelope?.statusCode === 200 &&
      envelope?.data &&
      typeof envelope.data === "object" &&
      !Array.isArray(envelope.data)
    ) {
      return envelope;
    }

    // Backend ANSWERED (200 HTTP) but the envelope doesn't shape up as a
    // successful author record — genuine "Author not found" / other
    // statusCode / empty data. This is not a transient failure (the
    // backend is up and responded), so keep collapsing to null exactly as
    // documented.
    return null;
  } catch (err) {
    // Axios / network / abort / parse errors all land here.
    console.log("[fetchAuthorDetails]", err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real author slug hit by
    // a slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load author details.");
    }
    return null;
  }
}

/**
 * Author profile lookup by slug. Usage:
 *   const envelope = await fetchAuthorDetails("arjun-kapoor");
 *   const author   = envelope?.data;
 *
 * Returns `null` on genuine backend-confirmed absence (missing slug, 404
 * envelope, other statusCode, malformed-but-answered envelope). As of
 * 2026-09-08, THROWS a plain Error instead of returning `null` on a
 * transient failure (network drop/timeout, or a 5xx) — see the comment on
 * `fetchAuthorDetailsRaw` above. Callers relying on the old "always null"
 * contract must let the throw propagate to an error.tsx boundary rather
 * than swallowing it.
 * Cached for AUTHOR_DETAILS_TTL seconds; invalidate with
 *   `revalidateTag("author-details")`.
 */
export const fetchAuthorDetails = createCachedHandler(fetchAuthorDetailsRaw, {
  keyPrefix: "author-details",
  revalidate: AUTHOR_DETAILS_TTL,
  tags: ["author-details"],
});

// =========================================================================
// PREVIOUS IMPLEMENTATION (native fetch + manual unstable_cache/cache)
// =========================================================================
// Preserved per repo convention. Replaced on 2026-04-24 because:
//   (a) the rest of the codebase uses Axios (`prLocalClientApi`),
//   (b) we introduced `createCachedHandler` as the canonical template
//       for Axios + unstable_cache + React.cache composition.
// -------------------------------------------------------------------------
// import { unstable_cache } from "next/cache";
// import { cache } from "react";
//
// const BASE_URL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
// const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
// const headers: HeadersInit = {
//   "Content-Type": "application/json",
//   "x-auth-token": API_KEY || "",
// };
//
// async function postReportAuthors(
//   endpoint: string,
//   url: string,
//   tag: string,
//   label: string
// ): Promise<ApiEnvelope | null> {
//   if (!BASE_URL) {
//     console.log(`[${label}] NEXT_PUBLIC_LOCAL_BASE_URL missing`);
//     return null;
//   }
//   try {
//     const res = await fetch(`${BASE_URL}${endpoint}`, {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ url }),
//       next: { revalidate: REPORT_AUTHORS_TTL, tags: [tag] },
//     });
//     if (!res.ok) {
//       console.log(`[${label}] non-ok HTTP status`, res.status, url);
//       return null;
//     }
//     const data = (await res.json()) as ApiEnvelope;
//     if (
//       data?.statusCode === 200 &&
//       Array.isArray(data?.data) &&
//       data.data.length > 0
//     ) {
//       return data;
//     }
//     return null;
//   } catch (err) {
//     console.log(`[${label}]`, err);
//     return null;
//   }
// }
//
// const getMCRReportAuthorsFromApi = unstable_cache(
//   async (url: string) =>
//     postReportAuthors("report/mrr/report-authors", url, "mcr-report-authors", "fetchMCRReportAuthors"),
//   ["mcr-report-authors"],
//   { revalidate: REPORT_AUTHORS_TTL, tags: ["mcr-report-authors"] }
// );
// export const fetchMCRReportAuthors = cache(async (body?: { url?: string }) => {
//   const url = body?.url?.trim() ?? "";
//   if (!url) return null;
//   return getMCRReportAuthorsFromApi(url);
// });
//
// const getPCReportAuthorsFromApi = unstable_cache(
//   async (url: string) =>
//     postReportAuthors("report/pcr/report-authors", url, "pcr-report-authors", "fetchPCReportAuthors"),
//   ["pcr-report-authors"],
//   { revalidate: REPORT_AUTHORS_TTL, tags: ["pcr-report-authors"] }
// );
// export const fetchPCReportAuthors = cache(async (body?: { url?: string }) => {
//   const url = body?.url?.trim() ?? "";
//   if (!url) return null;
//   return getPCReportAuthorsFromApi(url);
// });
//
// const getAuthorDetailsFromApi = unstable_cache(
//   async (slug: string): Promise<ApiEnvelope | null> => {
//     if (!BASE_URL) return null;
//     try {
//       const res = await fetch(`${BASE_URL}author/details`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({ slug }),
//         next: { revalidate: AUTHOR_DETAILS_TTL, tags: ["author-details"] },
//       });
//       if (!res.ok) return null;
//       const data = (await res.json()) as ApiEnvelope;
//       if (
//         data?.statusCode === 200 &&
//         data?.data &&
//         typeof data.data === "object" &&
//         !Array.isArray(data.data)
//       ) {
//         return data;
//       }
//       return null;
//     } catch (err) {
//       console.log("[fetchAuthorDetails]", err);
//       return null;
//     }
//   },
//   ["author-details"],
//   { revalidate: AUTHOR_DETAILS_TTL, tags: ["author-details"] }
// );
// export const fetchAuthorDetails = cache(async (body?: { slug?: string }) => {
//   const slug = body?.slug?.trim() ?? "";
//   if (!slug) return null;
//   return getAuthorDetailsFromApi(slug);
// });
