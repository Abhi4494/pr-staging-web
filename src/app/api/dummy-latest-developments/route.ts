// ─────────────────────────────────────────────────────────────────────────────
// /api/dummy-latest-developments — 2026-06-01
// ─────────────────────────────────────────────────────────────────────────────
// Placeholder route handler that mirrors the real PT latest-news endpoint
//   POST {NEXT_PUBLIC_LOCAL_BASE_URL}/product/price-trend/latest-news/list
// for the three RD pages whose backend news endpoint does not exist yet
// (MCR report, PCR report, PCR product). The "Latest Developments" card +
// modal on those pages talk to THIS route (via `fetchDummyLatestDevelopments`
// in src/lib/price-trends/api.ts) instead of the live backend, so the UI is
// fully functional against dummy data until the real endpoint ships.
//
// Request body (same keys the real fetcher sends):
//   { product_id: string, page: string, limit: string, news_id: string }
// Response (identical envelope shape to the real endpoint):
//   { statusCode, data: [...], page, limit, totalItems, totalPages, product }
//
// The data + pagination + single-item (`news_id`) logic all live in the
// shared dummy module so this handler stays a thin transport wrapper and the
// SSR first-page slice stays consistent with what the modal fetches.
// ─────────────────────────────────────────────────────────────────────────────

import { getDummyLatestNewsPage } from "@/lib/price-trends/dummyLatestNews";

export async function POST(req: Request) {
  try {
    // Defensive body parse — an empty / malformed body must not throw. Falls
    // back to an empty object so the coercions below produce sane defaults
    // (page 1, limit 10, no filter).
    const body = await req.json().catch(() => ({} as Record<string, unknown>));

    const productId = (body as Record<string, unknown>)?.product_id;
    const newsId = (body as Record<string, unknown>)?.news_id;
    const page = Number((body as Record<string, unknown>)?.page) || 1;
    const limit = Number((body as Record<string, unknown>)?.limit) || 10;

    const envelope = getDummyLatestNewsPage(
      page,
      limit,
      typeof newsId === "string" ? newsId : "",
      { id: productId as string | number | null, name: "" }
    );

    return new Response(JSON.stringify(envelope), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    // Mirror the error contract used by the other route handlers in this
    // project (see src/app/api/mcr-report-list/route.ts). Returns a non-200
    // so the client fetcher's shape-check treats it as a soft failure (card
    // hides / modal shows its retry hint) rather than crashing.
    return new Response(
      JSON.stringify({
        message: "An error occurred while processing your request.",
        error:
          typeof err === "object" && err !== null && "message" in err
            ? (err as { message?: string }).message
            : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
