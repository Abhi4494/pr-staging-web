import { cache } from "react";
import prLocalClientApi from "../axios/prLocalClientApi";
import { withLanguageCode } from "@/lib/localization/api";
import type { ApiBody } from "@/types";
import type { PriceTrendsLangCode } from "./static-translations";
import { isTransientApiError } from "@/utils/apiErrorClassification";

export const fetchPostServerPriceTrendsProductDetail = cache(
  async (
    body?: Record<string, string | number | boolean>,
    params?: Record<string, string | number>,
    // Localized PT-product setup (2026-06-09). Optional 3rd arg —
    // non-EN code → `withLanguageCode` merges `language_code` into the body;
    // EN / undefined → body BYTE-IDENTICAL so the existing EN SSR fetch is a no-op.
    langCode?: PriceTrendsLangCode
  ) => {
    try {
      const response = await prLocalClientApi.post(
        "product/price-trend",
        withLanguageCode(body as ApiBody | undefined, langCode),
        { params: { ...params } }
      );
      return response.data;
    } catch (err) {
      // 2026-12-04: a plain backend 404 (slug/translation missing) is an expected
      // "not found" that the page turns into notFound() — log as a warning, not an error.
      // Old: console.error("fetchPostServerPriceTrendsProductDetail failed:", err);
      if ((err as { response?: { status?: number } })?.response?.status === 404) {
        console.warn(
          "fetchPostServerPriceTrendsProductDetail: 404 (not found / no translation) for",
          (body as { url?: string } | undefined)?.url,
          langCode ?? "en"
        );
      } else {
        console.error("fetchPostServerPriceTrendsProductDetail failed:", err);
      }
      // OLD (preserved per memory rule): return null;
      // A transient failure (no response / 5xx) used to collapse to null the
      // same as a genuine backend "not found", so a real slug hit by a
      // slow/erroring API rendered the same hard 404 as one that never
      // existed. Throw instead so the page's notFound() is skipped and the
      // nearest error.tsx boundary renders "Something went wrong" instead.
      if (isTransientApiError(err)) {
        throw new Error("Temporarily unable to load price trend product details.");
      }
      return null;
    }
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// "Latest Developments" / Latest News List — SSR first page (2026-05-28,
// repointed to the unified endpoint 2026-06-01)
// ─────────────────────────────────────────────────────────────────────────────
// Powers the "Latest Developments" card in the sticky right column of the RD
// pages. As of 2026-06-01 the backend serves ALL RD page types from ONE
// endpoint keyed by `owner_type` (see api.ts → `LatestNewsOwnerType` and the
// `news/latest-news/list` body contract). These server fetchers SSR-render the
// first page (limit 4) so the card's data is present at first paint — text-only
// with pre-defined dimensions → zero CLS (the card sits above the sticky
// pricing card; a fetch-on-mount would shift it).
//
//   POST {NEXT_PUBLIC_LOCAL_BASE_URL}/news/latest-news/list
//   body: { owner_type, owner_id, news_id: "", page, limit }
//   200 → { statusCode, data: [ { id, heading, description, publish_date,
//           source } ], page, limit, totalItems, totalPages }
//
// `cache()` coalesces a duplicate invocation in the same SSR pass into one
// round-trip (same pattern as `fetchPostServerPriceTrendsProductDetail`).

// Owner types accepted by the unified endpoint. Mirrors `LatestNewsOwnerType`
// in api.ts (kept as a local copy so this server module doesn't import a
// "use client"-adjacent module; values must stay in sync with that union).
export type LatestNewsOwnerType =
  | "price-trend-product"
  | "pcr-product"
  | "mrr-report"
  | "pcr-report";

// Item shape of the envelope's `data[]` entry — matches `LatestDevelopmentItem`
// rendered by the shared card/modal.
export type LatestNewsItem = {
  id?: string | null;
  heading?: string | null;
  description?: string | null;
  publish_date?: string | null;
  source?: string | null;
};

// Generalized first-page fetcher for the RD cards. Returns ONLY the first-page
// items array, and is HARD-GATED to fail soft: any error, non-200, missing or
// non-array `data` → `[]`. The caller threads the array straight into the
// card, whose empty-state gate (`items.length === 0 → null`) then renders
// NOTHING. This is the "endpoint may not be live in prod yet" safety gate
// requested 2026-06-01 — no data AND error cases both collapse to no card,
// never a crash, never a broken shell.
export const fetchServerLatestNewsFirstPage = cache(
  async (
    ownerType: LatestNewsOwnerType,
    ownerId: number | string,
    limit: number = 4
  ): Promise<LatestNewsItem[]> => {
    // REQUIRED-FIELD GUARD. `owner_type` + `owner_id` are mandatory, non-empty
    // for the backend. If `owner_id` is missing/blank (null/undefined/"" from
    // partial upstream data), skip the request and return [] — the card's
    // empty-state gate then renders nothing. Avoids a guaranteed 400 on SSR.
    const ownerIdStr = String(ownerId ?? "").trim();
    if (!ownerType || !ownerIdStr) {
      return [];
    }
    try {
      const response = await prLocalClientApi.post("news/latest-news/list", {
        owner_type: ownerType,
        owner_id: ownerIdStr,
        news_id: "",
        page: "1",
        limit: String(limit),
      });
      const env = response?.data as
        | { statusCode?: number; data?: unknown }
        | undefined;
      // Only accept a confirmed 200 with an array payload — anything else
      // (error object, HTML error page, 404 because not-live-yet, empty) is
      // treated as "no data" and collapses the card.
      if (env && env.statusCode === 200 && Array.isArray(env.data)) {
        return env.data as LatestNewsItem[];
      }
      return [];
    } catch {
      return [];
    }
  }
);

// OLD (preserved per memory rule "never delete old code"): PT-only server
// fetcher that returned the FULL envelope from the now-removed
// `product/price-trend/latest-news/list`. Replaced by the owner-typed
// `fetchServerLatestNewsFirstPage` above (which returns just the items array,
// fail-soft to []). The resource-center page was updated to call the new
// helper with owner_type="price-trend-product".
//   export const fetchPostServerPriceTrendsLatestNews = cache(
//     async (productId: number | string, page: number = 1, limit: number = 4) => {
//       try {
//         const response = await prLocalClientApi.post(
//           "product/price-trend/latest-news/list",
//           { product_id: String(productId ?? ""), page: String(page),
//             limit: String(limit) }
//         );
//         return response.data;
//       } catch (err) {
//         return err;
//       }
//     }
//   );
