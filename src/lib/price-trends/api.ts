import prLocalClientApi from "../axios/prLocalClientApi";
import { withLanguageCode } from "@/lib/localization/api";
import type { ApiBody } from "@/types";
import type { PriceTrendsLangCode } from "./static-translations";
import { isTransientApiError } from "@/utils/apiErrorClassification";

export async function fetchPostPriceTrendsProductDetail(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>,
  // Localized PT-product setup (2026-06-09). Optional 3rd arg —
  // non-EN code → `withLanguageCode` merges `language_code` into the body; EN /
  // undefined → body returned BYTE-IDENTICAL so every existing EN caller is a
  // no-op.
  langCode?: PriceTrendsLangCode
) {
  try {
    const response = await prLocalClientApi.post(
      "product/price-trend",
      withLanguageCode(body as ApiBody | undefined, langCode),
      {
        params: {
          ...params,
        },
      }
    );

    return response.data;
  } catch (err) {
    console.error("fetchPostPriceTrendsProductDetail failed:", err);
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

// ─────────────────────────────────────────────────────────────────────────────
// Client-side "Latest Developments" pagination (2026-05-28)
// ─────────────────────────────────────────────────────────────────────────────
// Sibling to the server-side `fetchPostServerPriceTrendsLatestNews` in
// api.sever.ts. This variant is used INSIDE the LatestDevelopmentsModal
// for two flows:
//   1. First open of the modal → fetch page 1 with a larger limit
//      (modal shows more items than the 4-item card).
//   2. Infinite-scroll "load more" → fetch page N+1 when the
//      IntersectionObserver sentinel near the bottom of the list
//      crosses the viewport.
//   3. (2026-05-29) Single-item open → user clicks a specific news
//      row on the card; the modal opens directly to that one item.
//      Triggered by passing `newsId`. The backend filters server-side
//      and returns a single-item array in `data`. Sentinel + infinite
//      scroll are suppressed in this mode by the modal (see
//      LatestDevelopmentsModal.tsx — `newsId` prop branch).
//
// CWV-safety: this fetcher never fires until the user clicks the
// "Read More" button on the card OR a specific news row on the card
// (modal is dynamic-imported with `ssr: false` — see
// LatestDevelopments.tsx). So it adds zero work to initial page
// paint / hydration / TTI.
//
// The endpoint + body shape mirror the server fetcher exactly:
//   POST {NEXT_PUBLIC_LOCAL_BASE_URL}/product/price-trend/latest-news/list
//   body: { product_id, page, limit, news_id }
//                            (all string-coerced server-side)
//   200 → { statusCode, data: [...], page, limit, totalItems, totalPages }
// `news_id` is sent as an empty string when not in single-item mode —
// backend treats empty == "no filter" (confirmed 2026-05-29).
//
// Returns the parsed `.data` envelope on success, or the axios `err`
// object on failure (same defensive contract as the other functions in
// this file). Callers (the modal) shape-check before using.
// OLD (preserved per memory rule "never delete old code"):
//   export async function fetchPostPriceTrendsLatestNews(
//     productId: number | string,
//     page: number = 1,
//     limit: number = 10
//   ) {
//     try {
//       const response = await prLocalClientApi.post(
//         "product/price-trend/latest-news/list",
//         {
//           product_id: String(productId ?? ""),
//           page: String(page),
//           limit: String(limit),
//         }
//       );
//       return response.data;
//     } catch (err) {
//       return err;
//     }
//   }
// ─────────────────────────────────────────────────────────────────────────────
// UNIFIED Latest-News endpoint (2026-06-01) — `news/latest-news/list`
// ─────────────────────────────────────────────────────────────────────────────
// The backend went live with ONE endpoint for EVERY RD page type, keyed by
// `owner_type` (previously this was a PT-only endpoint, and the three other RD
// pages used a same-origin dummy route — both now removed). New body shape:
//   POST {NEXT_PUBLIC_LOCAL_BASE_URL}/news/latest-news/list
//   {
//     owner_type,   // which RD surface — see LatestNewsOwnerType
//     owner_id,     // ProductID (products) or ReportId (reports)
//     news_id,      // optional single-item filter; "" = no filter. When set,
//                   //   bypasses pagination + time-window (single item back).
//     page,         // default 1
//     limit,        // card uses 4, modal uses 10 (backend max 100)
//   }
//   200 → { statusCode, data: [...], page, limit, totalItems, totalPages }
// Envelope is identical to the old PT endpoint, so the modal's existing
// shape-checks (`statusCode === 200` + `Array.isArray(data)`) are unchanged.
export type LatestNewsOwnerType =
  | "price-trend-product"
  | "pcr-product"
  | "mrr-report"
  | "pcr-report";

// Private transport core — every public owner-typed fetcher below delegates
// here, so the path + body shape live in exactly ONE place. Same defensive
// contract as the rest of this file: resolved `.data` envelope on success, or
// the axios `err` object on failure (callers shape-check before using).
async function postLatestNewsList(
  ownerType: LatestNewsOwnerType,
  ownerId: number | string,
  page: number = 1,
  limit: number = 10,
  newsId?: string | null
) {
  // REQUIRED-FIELD GUARD. The backend treats `owner_type` + `owner_id` as
  // mandatory, non-empty fields — sending "" (or null/undefined coerced to "")
  // is a guaranteed 400. So if either is missing/blank (bad or partial upstream
  // data), DON'T fire the request: return a non-200-shaped object instead, so
  // the modal's `statusCode === 200` shape-check routes it to the soft-error
  // path (no crash, no bad render). `news_id` stays optional — "" = no filter.
  const ownerIdStr = String(ownerId ?? "").trim();
  if (!ownerType || !ownerIdStr) {
    return {
      message:
        "latest-news: missing required owner_type/owner_id — request skipped",
    };
  }
  try {
    const response = await prLocalClientApi.post("news/latest-news/list", {
      owner_type: ownerType,
      owner_id: ownerIdStr,
      // `news_id` always present (empty string = no filter) for body-shape
      // stability — one body shape hits the endpoint regardless of mode.
      news_id: String(newsId ?? ""),
      page: String(page),
      limit: String(limit),
    });
    return response.data;
  } catch (err) {
    console.error("postLatestNewsList failed:", err);
    return null;
  }
}

// Price-trend-product fetcher. Name kept unchanged because resource-center's
// LatestDevelopments card AND the modal's default fetcher both import it — now
// a thin delegate to the unified endpoint with owner_type="price-trend-product".
// Signature is byte-identical (productId → owner_id), so it's a drop-in.
// (The OLD body — which hit the now-removed `product/price-trend/latest-news/list`
// with a `product_id` key — is preserved in the commented block directly above.)
export async function fetchPostPriceTrendsLatestNews(
  productId: number | string,
  page: number = 1,
  limit: number = 10,
  // (2026-05-29) Optional single-item filter — forwarded as `news_id`.
  newsId?: string | null
) {
  return postLatestNewsList(
    "price-trend-product",
    productId,
    page,
    limit,
    newsId
  );
}

// ── RD-page owner-typed fetchers (2026-06-01) ──────────────────────────────
// One stable, module-level fetcher per RD owner_type, each matching the
// (ownerId, page, limit, newsId?) signature the shared View/Modal call. They
// are module-level (stable references) so passing one as the modal's `fetcher`
// prop never causes refetch churn (see Modal `loadPage` deps note). `ownerId`
// is the ReportId (mrr/pcr report) or ProductID (pcr product) for the page.
//   • /reports/[slug]                     → mrr-report
//   • /cost-analysis/[slug]               → pcr-report
//   • /production-cost-report-store/[slug] → pcr-product
export const fetchMrrReportLatestNews = (
  ownerId: number | string,
  page: number = 1,
  limit: number = 10,
  newsId?: string | null
) => postLatestNewsList("mrr-report", ownerId, page, limit, newsId);

export const fetchPcrReportLatestNews = (
  ownerId: number | string,
  page: number = 1,
  limit: number = 10,
  newsId?: string | null
) => postLatestNewsList("pcr-report", ownerId, page, limit, newsId);

export const fetchPcrProductLatestNews = (
  ownerId: number | string,
  page: number = 1,
  limit: number = 10,
  newsId?: string | null
) => postLatestNewsList("pcr-product", ownerId, page, limit, newsId);

// NOTE (2026-06-01): `fetchDummyLatestDevelopments` (which POSTed to the
// same-origin `/api/dummy-latest-developments` route) was REMOVED here once
// the real unified `news/latest-news/list` endpoint went live for all four RD
// owner types. The three RD pages now use the owner-typed fetchers above
// instead of the dummy route. The dummy route handler + dummy data module were
// deleted in the same change. (Recoverable from git — commit f80b19a6 introduced
// them; this commit removes them.)
