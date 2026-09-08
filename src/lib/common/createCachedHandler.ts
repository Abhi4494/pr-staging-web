/**
 * createCachedHandler — a reusable template for wrapping ANY async fetcher
 * (typically an Axios-based API call) in BOTH of Next.js's caching layers:
 *
 *   ┌──────────────────────────── React cache() ───────────────────────────┐
 *   │  (per-request / per-render dedup)                                     │
 *   │   ┌────────────────────── unstable_cache ─────────────────────────┐   │
 *   │   │  (cross-request ISR cache, revalidated on interval, taggable) │   │
 *   │   │   ┌────────────────── your fetcher ──────────────────────┐    │   │
 *   │   │   │  e.g. axios.post(...) + envelope validation          │    │   │
 *   │   │   └──────────────────────────────────────────────────────┘    │   │
 *   │   └───────────────────────────────────────────────────────────────┘   │
 *   └───────────────────────────────────────────────────────────────────────┘
 *
 * WHY BOTH LAYERS?
 * ----------------
 * - `unstable_cache` alone solves the CROSS-REQUEST case: two separate HTTP
 *   requests to your Next.js server asking for the same data share one
 *   cached value until `revalidate` seconds pass. This is what replaces
 *   fetch's built-in Data Cache when you're using Axios (Axios uses Node's
 *   http module and bypasses Next's fetch cache).
 *
 * - `React.cache()` alone solves the SAME-RENDER case: layout.tsx and
 *   page.tsx and a child component all calling the same handler during
 *   one render → only one underlying call. It does NOT persist across
 *   requests.
 *
 * - You want BOTH because:
 *     * Without `React.cache()`, every call within a render re-enters
 *       `unstable_cache`'s lookup path (key hashing, cache I/O) even on hits.
 *     * Without `unstable_cache`, each fresh request does a full backend
 *       round-trip — there's no ISR benefit.
 *
 * WHEN NOT TO USE THIS
 * --------------------
 * - If your handler is already native `fetch` with `next: { revalidate }`,
 *   skip this entirely. Next.js's built-in fetch cache handles BOTH layers
 *   already (cross-request cache + same-render dedup of identical URLs).
 * - If the response is user-specific (auth-gated, per-session), do NOT
 *   cache at all — `unstable_cache` is a shared cache across all users.
 * - If the fetcher takes non-serializable args (functions, class instances,
 *   AbortSignal), the cache key will be unstable/incorrect. Keep args to
 *   plain strings/numbers/serializable objects.
 *
 * USAGE
 * -----
 * ```ts
 * // 1. Write your raw Axios fetcher — handle all errors, return null on failure.
 * async function getAuthorDetailsRaw(slug: string) {
 *   try {
 *     const res = await prLocalClientApi.post("author/details", { slug });
 *     if (res?.status === 200 && res.data?.statusCode === 200 && res.data?.data) {
 *       return res.data;
 *     }
 *     return null;
 *   } catch (err) {
 *     console.log("[fetchAuthorDetails]", err);
 *     return null;
 *   }
 * }
 *
 * // 2. Wrap it.
 * export const fetchAuthorDetails = createCachedHandler(getAuthorDetailsRaw, {
 *   keyPrefix: "author-details",
 *   revalidate: 3600,                   // 1 hour ISR
 *   tags: ["author-details"],           // for revalidateTag() from webhooks
 * });
 *
 * // 3. Call it. First call hits backend; subsequent same-slug calls
 * //    within TTL return the cached envelope. Within a single render,
 * //    identical calls are deduped by React.cache().
 * const envelope = await fetchAuthorDetails("arjun-kapoor");
 * ```
 */

// Next.js persistent data-cache wrapper (survives across requests).
import { unstable_cache } from "next/cache";
// React per-render memoization (collapses duplicate calls in one render).
import { cache } from "react";

/**
 * Options passed to createCachedHandler.
 * All are scoped to the WRAPPED handler, not the underlying fetcher.
 */
export type CachedHandlerOptions = {
  /**
   * Stable string namespace used as part of the cache key.
   * Must be unique per logical resource (e.g. "author-details",
   * "mcr-report-authors"). Two handlers sharing a keyPrefix will
   * collide in the cache — don't do that.
   */
  keyPrefix: string;

  /**
   * Seconds before Next.js revalidates the cached entry in the
   * background. Defaults to 1 hour (3600s). Set to `false` for
   * a cache that never auto-revalidates (only invalidates via tag).
   * Set to `0` to effectively disable the persistent cache.
   */
  revalidate?: number | false;

  /**
   * Tag(s) that can be passed to `revalidateTag()` from a route
   * handler / server action / webhook to force-invalidate this
   * entry. Defaults to `[keyPrefix]` when omitted.
   */
  tags?: string[];
};

/**
 * Wrap an async fetcher in `unstable_cache` (cross-request) + `React.cache`
 * (per-render dedup). The returned handler has the same signature as the
 * fetcher you pass in — args become part of the cache key automatically.
 *
 * @param fetcher  Your raw async function. MUST be pure with respect to
 *                 its args (no side effects, no reading request-scoped
 *                 state like cookies/headers). Handle expected/genuine
 *                 failure paths yourself and return a serializable value
 *                 (including `null`) for those. EXCEPTION (2026-09-08,
 *                 see fetchAuthorDetailsRaw in lib/author/api.ts): a
 *                 fetcher MAY throw a plain `Error` for a TRANSIENT
 *                 failure (network drop/timeout, backend 5xx) so a caller
 *                 can let it propagate to an error.tsx boundary instead of
 *                 a hard notFound(). `unstable_cache` does not cache a
 *                 thrown/rejected result — a throw here is never cached,
 *                 the next call re-attempts the underlying fetch.
 * @param options  Cache-key prefix, TTL, and tag config.
 * @returns        A cached version of `fetcher` with an identical signature.
 */
export function createCachedHandler<
  // `Args` is the tuple of fetcher arguments — inferred automatically.
  Args extends readonly unknown[],
  // `Result` is whatever the fetcher resolves to — inferred automatically.
  Result
>(
  fetcher: (...args: Args) => Promise<Result>,
  options: CachedHandlerOptions
): (...args: Args) => Promise<Result> {
  // Pull defaults out of options — TTL of 1 hour, tags default to [keyPrefix].
  const {
    keyPrefix,
    revalidate = 3600,
    tags = [keyPrefix],
  } = options;

  // Inner layer: Next.js Data Cache. Cross-request, survives until TTL or
  // an explicit `revalidateTag(tag)` call. Cache key = [keyPrefix, ...args].
  //
  // NOTE on typing: `unstable_cache`'s generic inference can be finicky with
  // variadic tuples, so we cast at the seam. The external signature of the
  // returned handler remains fully type-safe.
  const cachedAcrossRequests = unstable_cache(
    fetcher as unknown as (...args: unknown[]) => Promise<Result>,
    [keyPrefix],
    {
      // TTL in seconds (or `false` for no auto-revalidation).
      revalidate,
      // Tags for `revalidateTag()` invalidation from webhooks / actions.
      tags,
    }
  ) as unknown as (...args: Args) => Promise<Result>;

  // Outer layer: React per-render memoization. Collapses N identical calls
  // during a single server render into ONE call to `cachedAcrossRequests`.
  // Keyed by argument reference/structural equality (React's internal logic).
  return cache(cachedAcrossRequests);
}
