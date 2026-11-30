"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopments.tsx — 2026-05-28, refactored 2026-06-01
// ─────────────────────────────────────────────────────────────────────────────
// Sticky-right-column card on /resource-center/[slug] (PT product detail).
// Sits BELOW the dark "Enquire for the latest <product> price" CTA card and
// ABOVE the "Our Clients" carousel (see PriceCarousel.tsx →
// CustomCarouselProduct for the placement).
//
// 2026-06-01 REFACTOR (per user ask — "ui will be same for everything" across
// all RD pages): the entire card markup + modal-trigger logic that USED to
// live inline in this file was extracted VERBATIM into the shared
// presentational component `LatestDevelopmentsView.tsx` so the same UI can be
// reused on the three other RD pages (MCR report, PCR report, PCR product)
// without duplicating markup. No code was deleted — it was relocated to the
// View (see git history of this file for the pre-extraction inline version).
//
// This file is now a THIN context adapter: it reads the resource-center page
// data off `usePriceTrendProduct()` and hands it to the View, wired to the
// LIVE PT endpoint fetcher (`fetchPostPriceTrendsLatestNews`). The RD pages
// render the same View via LatestDevelopmentsRD.tsx with dummy data + the
// dummy fetcher instead.
//
// CWV contract is unchanged and now lives in LatestDevelopmentsView.tsx's
// header — text-only, data present at first paint (SSR via context, no
// fetch-on-mount → zero CLS), heavy modal deferred via next/dynamic ssr:false
// + click gate. Empty-state `.length > 0` gate is enforced inside the View.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
// 2026-06-01: shared View relocated to ui/common (used by both this
// resource-center wrapper and the 3 RD pages). This file stays here as it's
// PT-page-specific (reads usePriceTrendProduct from the local container).
import LatestDevelopmentsView from "../../common/LatestDevelopmentsView";
import { fetchPostPriceTrendsLatestNews } from "@/lib/price-trends/api";

const LatestDevelopments = () => {
  // `latestNews` (server-fetched, threaded through context), plus `id`
  // (=ProductID) + `productName` for the modal. All already live on the
  // context (set in PriceTrendDetailPageContainer) — no new prop wiring.
  const { latestNews, id, productName } = usePriceTrendProduct();

  // The View enforces the empty-state gate itself (renders null on an empty
  // list), so we can hand it the array unconditionally.
  return (
    <LatestDevelopmentsView
      items={latestNews ?? []}
      productId={id}
      productName={productName}
      // Resource-center uses the LIVE backend endpoint. (The View's modal
      // also defaults to this fetcher, but we pass it explicitly for clarity
      // and to keep the live-vs-dummy choice visible at the call site.)
      fetcher={fetchPostPriceTrendsLatestNews}
      // (2026-07-15) SEO: emit each SSR item's full description into the
      // crawlable HTML but keep it out of the visible UI — the View renders it
      // in an `sr-only` <p> (clipped, no paint) so Google reads it in source
      // while users see nothing → no LCP/CLS cost. Resource-center only.
      // Bounded by the SSR fetch limit (currently 4; bump the page's
      // `fetchServerLatestNewsFirstPage` limit to expose more).
      showInlineDetails
    />
  );
};

export default LatestDevelopments;
