/**
 * Cached API functions for Root Layout
 *
 * These use native fetch() (NOT Axios) so that Next.js ISR caching works.
 * Axios bypasses Next.js's built-in fetch cache — these functions exist
 * specifically for the root layout where caching is critical.
 *
 * How it works:
 * - React.cache() deduplicates calls within a single render/request
 *   (e.g., if layout.tsx and page.tsx both call fetchCategoriesCached,
 *   only 1 actual fetch happens)
 * - next: { revalidate } caches the response across ALL requests via ISR
 *   (e.g., revalidate: 3600 means the API is called at most once per hour,
 *   all users get the cached version instantly)
 *
 * These functions are ONLY used in layout.tsx. Other pages/components
 * continue using the original Axios-based functions from api.ts.
 */
import { cache } from "react";

// OLD (preserved per memory rule): const BASE_URL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
// These functions are ONLY ever called from layout.tsx / server wrapper
// components (never "use client") — confirmed 2026-09-08 — so this is a safe
// unconditional swap, no typeof-window branch needed. ADMIN_API_INTERNAL_URL
// falls back to the public URL when unset (local dev, Vercel preview), so
// behavior is unchanged everywhere except the real self-hosted box. See the
// 2026-09-08 outage-fix note in src/lib/axios/apiClient.ts for the full story.
const BASE_URL =
  process.env.ADMIN_API_INTERNAL_URL || process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

/** Common headers for all API calls */
const headers: HeadersInit = {
  "Content-Type": "application/json",
  "x-auth-token": API_KEY || "",
};

/**
 * Cached categories for header navigation menu.
 * Revalidates every 1 hour (3600s) — categories rarely change.
 * Deduped within a single request via React.cache().
 */
export const fetchCategoriesCached = cache(async () => {
  try {
    const res = await fetch(`${BASE_URL}master/industries/list`, {
      method: "POST",
      headers,
      body: JSON.stringify({ name: "" }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const data = await res.json();

    if (
      data?.statusCode === 200 &&
      data?.data !== undefined &&
      Array.isArray(data.data) &&
      data.data.length > 0
    ) {
      return data;
    }
    return null;
  } catch {
    return null;
  }
});

/**
 * Cached counter values for header (report counts, subscriptions, etc).
 * Revalidates every 1 hour (3600s) — counters change infrequently.
 * Deduped within a single request via React.cache().
 */
export const fetchCounterValuesCached = cache(async () => {
  try {
    const res = await fetch(`${BASE_URL}master/setting`, {
      method: "GET",
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const data = await res.json();

    if (data?.statusCode === 200 && data?.data) {
      return data;
    }
    return null;
  } catch {
    return null;
  }
});

/**
 * Cached analytics/SEO head scripts (GTM, Clarity, webmaster tags).
 * Revalidates every 24 hours (86400s) — scripts almost never change.
 * Deduped within a single request via React.cache().
 *
 * Tagged with "head-script" (2026-05-12) so the admin revalidate
 * endpoint at `/api/revalidate/head-script` can bust the cache
 * on-demand via `revalidateTag("head-script")` — used when SEO
 * pushes a GTM/Clarity/webmaster-tag update and the 24h TTL is too
 * slow. The tag string MUST match the constant in
 * `src/app/api/revalidate/head-script/route.ts`; if you rename it
 * here, rename it there too.
 */
export const fetchHeadScriptCached = cache(async () => {
  try {
    const res = await fetch(`${BASE_URL}master/seo-setting`, {
      method: "GET",
      headers,
      next: { revalidate: 86400, tags: ["head-script"] },
    });

    if (!res.ok) return null;

    const data = await res.json();

    if (data?.statusCode === 200 && data?.data) {
      return data;
    }
    return null;
  } catch {
    return null;
  }
});
