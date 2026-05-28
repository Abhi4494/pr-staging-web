import { cache } from "react";
import prLocalClientApi from "../axios/prLocalClientApi";

export const fetchPostServerPriceTrendsProductDetail = cache(
  async (
    body?: Record<string, string | number | boolean>,
    params?: Record<string, string | number>
  ) => {
    try {
      const response = await prLocalClientApi.post(
        "product/price-trend",
        { ...body },
        { params: { ...params } }
      );
      return response.data;
    } catch (err) {
      return err;
    }
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// "Latest Developments" / Latest News List (2026-05-28)
// ─────────────────────────────────────────────────────────────────────────────
// Powers the new "Latest Developments" card in the sticky right column of
// /resource-center/[slug] (PT product detail). Endpoint contract from
// backend:
//
//   POST {NEXT_PUBLIC_LOCAL_BASE_URL}/product/price-trend/latest-news/list
//   body: { product_id: string, page: string, limit: string }
//   200 → {
//     statusCode: 200,
//     data: [
//       { id, heading, description, publish_date, source }
//     ],
//     page, limit, totalItems, totalPages,
//     product: { id, name }
//   }
//
// `cache()` wraps the call so a duplicate invocation in the same SSR pass
// (e.g. if metadata generation later needs the news list too) coalesces
// into a single network round-trip — same pattern as
// `fetchPostServerPriceTrendsProductDetail` above. The page.tsx caller
// wraps this in a try/catch (and fires it in parallel with the other
// product-agnostic fetches) so any failure here degrades to "no card
// rendered" — never crashes the page.
//
// Performance note: keep `limit` small (default caller passes 4 — the
// Figma shows 4 items in the card). The component is text-only with
// pre-defined dimensions, so the data has zero CLS impact regardless of
// how many items come back.
export const fetchPostServerPriceTrendsLatestNews = cache(
  async (productId: number | string, page: number = 1, limit: number = 4) => {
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
);
