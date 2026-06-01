"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopmentsRD.tsx — 2026-06-01
// ─────────────────────────────────────────────────────────────────────────────
// "Latest Developments" card for the three RD (report-detail) pages whose
// backend news endpoint does NOT exist yet:
//   • MCR report   → /reports/[slug]                     (MCRReportsContainerPage)
//   • PCR report   → /cost-analysis/[slug]               (ReportOverview)
//   • PCR product  → /production-cost-report-store/[slug] (ProductOverview)
//
// It is a thin DUMMY adapter around the shared `LatestDevelopmentsView`:
// renders the SAME card UI as the live resource-center card, but sourced from
// the static dummy module instead of a live endpoint. Dropped into each
// sidebar directly ABOVE the "Choose What's Right for You" pricing card.
//
// Why static first-page items (not a fetch-on-mount)?
//   The card sits above the sticky pricing card. If it fetched on mount and
//   popped in, it would push the pricing card down → CLS. Passing the static
//   `DUMMY_LATEST_NEWS_FIRST_PAGE` slice renders the 4 items synchronously at
//   first paint (SSR + hydration agree), so the pricing card never shifts.
//   The modal still lazy-loads further pages from the dummy route on click.
//
// Swap-to-real path (when the backend endpoint ships for these pages):
//   replace `items` with the server-fetched first page and `fetcher` with
//   `fetchPostPriceTrendsLatestNews` — no UI changes (the View is shared).
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import LatestDevelopmentsView from "./LatestDevelopmentsView";
import { fetchDummyLatestDevelopments } from "@/lib/price-trends/api";
import { DUMMY_LATEST_NEWS_FIRST_PAGE } from "@/lib/price-trends/dummyLatestNews";

type Props = {
  // Report/product id — forwarded to the dummy fetcher's `product_id`. The
  // dummy route ignores it for data selection (returns the same pool), but
  // keeping it threaded means the swap to the real, product-scoped endpoint
  // is a one-liner. Accepts the loose shapes the 3 callers have on hand.
  productId?: number | string | null;
  // Used only for the modal subtitle ("<name> market — news ..."). Optional;
  // falls back to a generic subtitle inside the modal when absent.
  productName?: string | null;
};

const LatestDevelopmentsRD = ({ productId, productName }: Props) => {
  return (
    <LatestDevelopmentsView
      items={DUMMY_LATEST_NEWS_FIRST_PAGE}
      productId={productId}
      productName={productName}
      fetcher={fetchDummyLatestDevelopments}
    />
  );
};

export default LatestDevelopmentsRD;
