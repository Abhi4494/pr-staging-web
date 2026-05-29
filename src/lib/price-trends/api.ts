import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchPostPriceTrendsProductDetail(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>
) {
  try {
    const response = await prLocalClientApi.post(
      "product/price-trend",
      { ...body },
      {
        params: {
          ...params,
        },
      }
    );

    return response.data;
  } catch (err) {
    return err;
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
export async function fetchPostPriceTrendsLatestNews(
  productId: number | string,
  page: number = 1,
  limit: number = 10,
  // (2026-05-29) Optional single-item filter. Pass the news row's `id`
  // to fetch ONLY that one item. Omit / pass null / pass empty string
  // for the existing paginated behavior. String-coerced and sent as
  // empty string when absent — backend treats empty as "no filter".
  newsId?: string | null
) {
  try {
    const response = await prLocalClientApi.post(
      "product/price-trend/latest-news/list",
      {
        product_id: String(productId ?? ""),
        page: String(page),
        limit: String(limit),
        // `news_id` is always present in the body for shape stability —
        // empty string when not filtering. Avoids two different body
        // shapes hitting the same endpoint (easier server-side parsing,
        // easier debugging in network panel).
        news_id: String(newsId ?? ""),
      }
    );
    return response.data;
  } catch (err) {
    return err;
  }
}
