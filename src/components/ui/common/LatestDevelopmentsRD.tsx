"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopmentsRD.tsx — 2026-06-01 (dummy → live, same day)
// ─────────────────────────────────────────────────────────────────────────────
// "Latest Developments" card for the three RD (report-detail) pages, now wired
// to the LIVE unified `news/latest-news/list` endpoint (the dummy route +
// dummy data module it briefly used were removed once the API went live):
//   • MCR report   → /reports/[slug]                      (mrr-report)
//   • PCR report   → /cost-analysis/[slug]                (pcr-report)
//   • PCR product  → /production-cost-report-store/[slug] (pcr-product)
//
// Thin adapter around the shared `LatestDevelopmentsView`: same card UI as the
// resource-center (PT product) card, parameterized by `ownerType`. Dropped into
// each sidebar directly ABOVE the pricing card.
//
// Why `items` is a PROP (server-fetched), not a fetch-on-mount?
//   The card sits above the sticky pricing card. A fetch-on-mount that popped
//   in would push the pricing card down → CLS. Each RD route SSR-fetches the
//   first page (limit 4) for its owner_type and threads it in as `items`, so
//   the rows render synchronously at first paint (SSR + hydration agree) and
//   the pricing card never shifts. The modal lazy-loads further pages (limit
//   10) from the live endpoint on click via the owner-typed `fetcher` below.
//
// No-data / error gate: when the SSR fetch returns [] (endpoint not live yet,
// error, or genuinely no news), the View's empty-state gate renders NOTHING —
// no shell, no reserved height, no CLS. (Requested 2026-06-01.)
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import LatestDevelopmentsView, {
  type LatestDevelopmentItem,
} from "./LatestDevelopmentsView";
import {
  fetchMrrReportLatestNews,
  fetchPcrReportLatestNews,
  fetchPcrProductLatestNews,
} from "@/lib/price-trends/api";

// RD owner types this adapter serves. (The PT-product card uses its own
// context-bound wrapper — LatestDevelopments.tsx — not this one.)
type RDOwnerType = "mrr-report" | "pcr-report" | "pcr-product";

// Stable, module-level owner_type → fetcher map. Module-level so the reference
// handed to the modal's `fetcher` prop is stable across renders (no refetch
// churn — see LatestDevelopmentsModal `loadPage` deps note).
const RD_FETCHERS: Record<
  RDOwnerType,
  (
    ownerId: number | string,
    page: number,
    limit: number,
    newsId?: string | null
  ) => Promise<unknown>
> = {
  "mrr-report": fetchMrrReportLatestNews,
  "pcr-report": fetchPcrReportLatestNews,
  "pcr-product": fetchPcrProductLatestNews,
};

type Props = {
  // Which RD surface this card sits on — selects the owner-typed fetcher for
  // the modal AND matches the server-side `owner_type` used to SSR `items`.
  ownerType: RDOwnerType;
  // First-page items (limit 4), fetched SERVER-SIDE in the route and threaded
  // in so the card has its data at first paint (no fetch-on-mount → no CLS).
  // An empty array (error / no-data / endpoint-not-live) flows into the View's
  // empty-state gate, which renders nothing.
  items: LatestDevelopmentItem[];
  // owner_id — ReportId (reports) or ProductID (pcr product). Forwarded to the
  // modal's fetcher as `owner_id`. Accepts the loose shapes the 3 callers have.
  productId?: number | string | null;
  // Modal subtitle only ("<name> market — news ..."). Optional; falls back to
  // a generic subtitle inside the modal when absent.
  productName?: string | null;
  // Localized labels (2026-06-02): pass-through to LatestDevelopmentsView for
  // the MCR localized tree (from static_words). Omitted by EN / PCR callers →
  // the View/modal render their English literals via the `||` fallbacks.
  latestDevelopmentsLabel?: string;
  readMoreLabel?: string;
  newsUpdatesLabel?: string;
};

const LatestDevelopmentsRD = ({
  ownerType,
  items,
  productId,
  productName,
  latestDevelopmentsLabel,
  readMoreLabel,
  newsUpdatesLabel,
}: Props) => {
  return (
    <LatestDevelopmentsView
      items={items ?? []}
      productId={productId}
      productName={productName}
      fetcher={RD_FETCHERS[ownerType]}
      latestDevelopmentsLabel={latestDevelopmentsLabel}
      readMoreLabel={readMoreLabel}
      newsUpdatesLabel={newsUpdatesLabel}
    />
  );
};

export default LatestDevelopmentsRD;
