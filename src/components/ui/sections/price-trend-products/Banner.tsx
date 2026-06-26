"use client";
// Banner — thin CLIENT wrapper (resource-center / price-trend detail banner).
// ─────────────────────────────────────────────────────────────────────────
// REFACTORED 2026-06-26 (perf/lcp-lab-experiments — Lever B, LCP fix).
//
// WHAT CHANGED:
//   This component used to render BOTH the banner heading (<section> with the
//   LCP <h1> + breadcrumb + author byline) AND the mobile sticky Enquire-strip
//   (IntersectionObserver-driven), all inside one "use client" file. Because
//   the whole detail page is wrapped in the client container
//   (PriceTrendDetailContainer), that put the LCP <h1> inside the client
//   hydration tree, where the multi-second hydration burst on throttled mobile
//   deferred its paint (see PriceTrendBanner.tsx header + the trace at
//   dummy/psi-reports/rc-localhost-lcp-trace-2026-06-26.json).
//
//   The implementation was SPLIT (not deleted — relocated) into:
//     • PriceTrendBanner.tsx   → SERVER component: the heading <section>
//                                (H1 + breadcrumb + byline). Zero JS.
//     • BannerEnquireStrip.tsx → CLIENT island: the mobile sticky strip
//                                (IO + matchMedia + state).
//
//   Banner now just composes the two so its EXTERNAL CONTRACT is unchanged
//   (same props, same rendered output). This keeps the OTHER consumers of the
//   container that still render <Banner> (the localized resource-center page
//   and /price-trend-products) byte-identical and unbroken.
//
//   The LCP win itself comes from the SERVER page passing <PriceTrendBanner/>
//   directly as the container's new `banner` prop — which bypasses this client
//   wrapper entirely, so the H1 renders as a pure Server Component (no
//   hydration). This wrapper is the backward-compatible fallback path.
//
//   Original 460-line implementation (heading <section> + inline sticky strip
//   + the two IntersectionObservers + style objects) is preserved verbatim
//   across PriceTrendBanner.tsx and BannerEnquireStrip.tsx, and remains in this
//   file's git history.

import React from "react";
import PriceTrendBanner from "./PriceTrendBanner";
import BannerEnquireStrip from "./BannerEnquireStrip";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import type { Author } from "@/lib/author/api";

type Props = {
  productName?: string;
  heading?: string;
  seoData?: Record<string, string>;
  // `url` is still accepted for backward-compat with the container's call site
  // (it threaded the slug here for the old inline strip's pricerequest link).
  // The strip now reads `url` off the shared context directly, so this prop is
  // no longer consumed here — kept on the type so existing callers don't break.
  url?: string;
  authors?: Author[] | null;
};

const Banner = ({ productName, heading, seoData, authors = [] }: Props) => {
  // The heading byline localizes its "Written By" label off the shared context
  // (origin: server `staticWords`). `modifiedDate` is threaded through too
  // (byline currently renders it hidden — showLastUpdated={false} inside
  // PriceTrendBanner — but the value travels for parity with the old inline
  // Banner, which also read it from this context).
  const { modifiedDate, staticWords } = usePriceTrendProduct();

  return (
    <>
      {/* Heading section (server-renderable markup; here it hydrates as part
          of this client wrapper on the fallback path). Identical DOM to the
          old inline heading. */}
      <PriceTrendBanner
        productName={productName ?? ""}
        heading={heading || ""}
        seoData={seoData || {}}
        authors={authors}
        modifiedDate={modifiedDate ?? undefined}
        writtenByLabel={staticWords?.written_by}
      />
      {/* Mobile sticky Enquire-strip (client island). */}
      <BannerEnquireStrip />
    </>
  );
};

export default Banner;
