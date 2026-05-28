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
//
// CWV-safety: this fetcher never fires until the user clicks the
// "Read More" button on the card (modal is dynamic-imported with
// `ssr: false` — see LatestDevelopments.tsx). So it adds zero work to
// initial page paint / hydration / TTI.
//
// The endpoint + body shape mirror the server fetcher exactly:
//   POST {NEXT_PUBLIC_LOCAL_BASE_URL}/product/price-trend/latest-news/list
//   body: { product_id, page, limit }   (all string-coerced server-side)
//   200 → { statusCode, data: [...], page, limit, totalItems, totalPages }
//
// Returns the parsed `.data` envelope on success, or the axios `err`
// object on failure (same defensive contract as the other functions in
// this file). Callers (the modal) shape-check before using.
export async function fetchPostPriceTrendsLatestNews(
  productId: number | string,
  page: number = 1,
  limit: number = 10
) {
  try {
    const response = await prLocalClientApi.post(
      "product/price-trend/latest-news/list",
      {
        product_id: String(productId ?? ""),
        page: String(page),
        limit: String(limit),
      }
    );
    return response.data;
  } catch (err) {
    return err;
  }
}
