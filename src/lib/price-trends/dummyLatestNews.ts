// ─────────────────────────────────────────────────────────────────────────────
// dummyLatestNews.ts — 2026-06-01
// ─────────────────────────────────────────────────────────────────────────────
// Placeholder data source for the "Latest Developments" card on the three
// RD (report-detail) pages that do NOT yet have a backend news endpoint:
//   • MCR report   → /reports/[slug]
//   • PCR report   → /cost-analysis/[slug]
//   • PCR product  → /production-cost-report-store/[slug]
//
// The real PT (price-trend / resource-center) card is powered by the live
// `product/price-trend/latest-news/list` endpoint. That endpoint is not
// implemented for the three pages above, so — per the user ask (2026-06-01)
// — we ship the SAME UI now against dummy data exposed through a Next route
// handler (src/app/api/dummy-latest-developments/route.ts) that mirrors the
// real API's response shape EXACTLY. When the backend lands, swapping the
// dummy fetcher for the real one is the only change needed (no UI churn).
//
// Shape contract (mirrors the real envelope verbatim):
//   {
//     statusCode: 200,
//     data: [{ id, heading, description, publish_date, source }],
//     page, limit, totalItems, totalPages,
//     product: { id, name }
//   }
//
// `publish_date` is intentionally in the API's "DD Mon YYYY" string format
// (e.g. "27 May 2026") so the card's existing `formatDevDate` parser and the
// modal's `formatModalDate` parser both work unchanged against this data.
// ─────────────────────────────────────────────────────────────────────────────

// Item shape mirrors the API envelope's `data[]` entry (same alias the card
// and modal use locally). Kept self-contained here so this dummy module has
// no cross-file type dependency.
export type DummyLatestNewsItem = {
  id: string;
  heading: string;
  description: string;
  publish_date: string;
  source: string | null;
};

// Envelope returned by `getDummyLatestNewsPage` — identical key set to the
// real latest-news response so callers (route handler + client fetcher) can
// be byte-compatible with the production contract.
export type DummyLatestNewsEnvelope = {
  statusCode: number;
  data: DummyLatestNewsItem[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  product: { id: string; name: string };
};

// ─────────────────────────────────────────────────────────────────────────────
// Dummy pool. ~14 items so the modal's "Read More" pagination has multiple
// pages to scroll through (default modal limit = 10 → 2 pages). Headings /
// descriptions are generic-but-plausible commodity-market news so the card
// reads convincingly on every RD page regardless of the actual product.
// Dates are spread across recent weeks, newest first, in "DD Mon YYYY" form.
// ─────────────────────────────────────────────────────────────────────────────
export const DUMMY_LATEST_NEWS: DummyLatestNewsItem[] = [
  {
    id: "dummy-1",
    heading: "Feedstock costs ease as crude softens for a third straight week",
    description:
      "Lower upstream feedstock and energy costs trimmed production margins this week, with spot quotations drifting down across major hubs as downstream buyers stayed on the sidelines.",
    publish_date: "30 May 2026",
    source: null,
  },
  {
    id: "dummy-2",
    heading: "New emission norms tighten regional supply, lifting offers",
    description:
      "Updated environmental compliance rules forced temporary run-rate cuts at several plants, tightening near-term availability and nudging producer offers higher into the new quarter.",
    publish_date: "28 May 2026",
    source: null,
  },
  {
    id: "dummy-3",
    heading: "Port congestion delays cargoes, widening regional price spreads",
    description:
      "Vessel queues at key export terminals pushed out delivery schedules, widening the price gap between import-dependent and domestically supplied markets.",
    publish_date: "26 May 2026",
    source: null,
  },
  {
    id: "dummy-4",
    heading: "Demand recovery in construction sector firms up sentiment",
    description:
      "A pickup in seasonal construction activity supported demand expectations, with traders reporting firmer enquiry levels after a subdued start to the month.",
    publish_date: "23 May 2026",
    source: null,
  },
  {
    id: "dummy-5",
    heading: "Major producer announces planned turnaround for Q3",
    description:
      "A scheduled maintenance turnaround at a large integrated facility is expected to remove notable tonnage from the market during the third quarter, prompting early restocking.",
    publish_date: "21 May 2026",
    source: null,
  },
  {
    id: "dummy-6",
    heading: "Freight rates climb on tighter container availability",
    description:
      "Rising ocean freight and a shortage of equipment on key trade lanes added to landed costs, partially offsetting softer ex-works numbers for import buyers.",
    publish_date: "19 May 2026",
    source: null,
  },
  {
    id: "dummy-7",
    heading: "Inventory drawdowns point to a more balanced market",
    description:
      "Steady destocking through the first half of the month brought channel inventories closer to normal, easing the oversupply pressure seen earlier in the year.",
    publish_date: "16 May 2026",
    source: null,
  },
  {
    id: "dummy-8",
    heading: "Export incentives revised, reshaping trade flows",
    description:
      "A revision to export rebate policy altered the relative competitiveness of regional suppliers, redirecting some volumes toward higher-netback destinations.",
    publish_date: "14 May 2026",
    source: null,
  },
  {
    id: "dummy-9",
    heading: "Currency moves cushion landed costs for key importers",
    description:
      "A firmer local currency partly absorbed higher dollar-denominated offers, keeping landed costs broadly stable for buyers in several import markets.",
    publish_date: "12 May 2026",
    source: null,
  },
  {
    id: "dummy-10",
    heading: "Spot activity thin ahead of contract settlement talks",
    description:
      "Buyers and sellers held back from the spot market in anticipation of monthly contract negotiations, leaving liquidity light and quotations largely nominal.",
    publish_date: "09 May 2026",
    source: null,
  },
  {
    id: "dummy-11",
    heading: "Unplanned outage briefly disrupts downstream supply",
    description:
      "A short-lived unplanned outage at a regional unit interrupted downstream deliveries for several days before operations were restored to normal rates.",
    publish_date: "07 May 2026",
    source: null,
  },
  {
    id: "dummy-12",
    heading: "Producers signal price hikes for the coming month",
    description:
      "Several producers communicated intended increases for next month's offers, citing higher input costs and improving demand visibility into the peak season.",
    publish_date: "05 May 2026",
    source: null,
  },
  {
    id: "dummy-13",
    heading: "Trade body flags raw-material shortage risk",
    description:
      "An industry association warned that constrained raw-material availability could pressure operating rates later in the year if procurement bottlenecks persist.",
    publish_date: "02 May 2026",
    source: null,
  },
  {
    id: "dummy-14",
    heading: "Quarterly review shows margins stabilising near long-run average",
    description:
      "A quarterly margin review indicated that producer profitability has settled close to its long-run average after a volatile opening to the year.",
    publish_date: "29 Apr 2026",
    source: null,
  },
];

// Convenience export for the SSR initial render. The card shows 4 items on
// first paint (same as the real resource-center card's `limit: 4` server
// fetch), so this slice renders synchronously with zero CLS — no fetch on
// mount, no pop-in that would shift the pricing card below it.
export const DUMMY_LATEST_NEWS_FIRST_PAGE: DummyLatestNewsItem[] =
  DUMMY_LATEST_NEWS.slice(0, 4);

// ─────────────────────────────────────────────────────────────────────────────
// getDummyLatestNewsPage — single paginator used by BOTH the route handler
// and (indirectly) the SSR slice above. Honors:
//   • `newsId` — single-item mode: returns just the matching item (totalPages
//     forced to 1), mirroring the real endpoint's `news_id` filter behavior.
//   • `page` / `limit` — standard 1-indexed pagination over the pool.
// All inputs are coerced defensively so a malformed body from the route can
// never throw (out-of-range page → empty data array, never a crash).
// ─────────────────────────────────────────────────────────────────────────────
export function getDummyLatestNewsPage(
  page: number = 1,
  limit: number = 10,
  newsId?: string | null,
  product?: { id?: string | number | null; name?: string | null }
): DummyLatestNewsEnvelope {
  const safeProduct = {
    id: String(product?.id ?? ""),
    name: String(product?.name ?? ""),
  };

  // Single-item mode — return only the requested item (or an empty array if
  // the id doesn't match the pool). Matches the real endpoint contract used
  // by the card's row-click flow.
  const trimmedNewsId = typeof newsId === "string" ? newsId.trim() : "";
  if (trimmedNewsId) {
    const match = DUMMY_LATEST_NEWS.filter((n) => n.id === trimmedNewsId);
    return {
      statusCode: 200,
      data: match,
      page: 1,
      limit,
      totalItems: match.length,
      totalPages: 1,
      product: safeProduct,
    };
  }

  // Paginated mode — clamp inputs, slice the pool.
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 10;
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const totalItems = DUMMY_LATEST_NEWS.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeLimit));
  const start = (safePage - 1) * safeLimit;
  const data = DUMMY_LATEST_NEWS.slice(start, start + safeLimit);

  return {
    statusCode: 200,
    data,
    page: safePage,
    limit: safeLimit,
    totalItems,
    totalPages,
    product: safeProduct,
  };
}
