// ============================================================================
// /trade-intelligence  —  client-facing video showcase landing page
// ----------------------------------------------------------------------------
// Created 2026-05-22 to host a marketing/walkthrough video for a client demo.
// Lives under (site)/(public) so it inherits the standard header + footer
// chrome. The page itself is a thin server shell; all visuals live in
// TradeIntelligenceContainer (client component — it owns the <video> play
// state). The video CDN link lives at the VIDEO_SRC swap point at the top of
// TradeIntelligenceContainer.tsx.
//
// SEO: this page now pulls its meta from the SEO API (same `pageSeoData` flow
// as the rest of the public site, slug "trade-intelligence"), BUT robots is
// HARD-LOCKED to noindex/nofollow regardless of what the API returns — this is
// a demo surface and must never enter the search index. See generateMetadata.
// ============================================================================

import TradeIntelligenceContainer from "@/components/ui/sections/trade-intelligence/TradeIntelligenceContainer";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";

// Slug the SEO API keys this page on. Kept in one place so the fetch + any
// future references stay in sync with the route name.
const SEO_SLUG = "trade-intelligence";

// Static fallbacks used when the SEO API is unreachable / returns no row for
// this slug. Generic + video-agnostic on purpose.
const FALLBACK_TITLE = "Trade Intelligence | Procurement Resource";
const FALLBACK_DESCRIPTION = "Watch the video.";

export async function generateMetadata() {
  // Default to the static fallbacks; overlay API values when present.
  let title = FALLBACK_TITLE;
  let description = FALLBACK_DESCRIPTION;
  // canonical/keywords/meta-tags only get set if the API actually returns them.
  let canonical: string | undefined;
  let keywords: string | undefined;
  let metaTags: string | undefined;
  let breadcrumb: string | undefined;

  const response = await pageSeoData({ slug: SEO_SLUG });

  // pageSeoData returns null on any error/empty case — fall through to the
  // static fallbacks in that branch (page still renders with sane meta).
  const seoData =
    response && response.statusCode === 200 ? response.data : undefined;

  if (seoData) {
    title = seoData.MetaTitle || FALLBACK_TITLE;
    description = seoData.MetaDescription || FALLBACK_DESCRIPTION;
    canonical = seoData.CanonicalUrl || undefined;
    keywords = seoData.MetaKeywords || undefined;
    metaTags = seoData.MetaTags || undefined;
    breadcrumb = seoData.BreadCrumb || undefined;
  }

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    keywords,
    // ── HARD LOCK: noindex + nofollow, ALWAYS. ──
    // We intentionally ignore the API's IsIndex / IsFollow flags here (unlike
    // the other public pages which honour them). This is a client-demo surface
    // and must stay out of the search index no matter how the SEO row is set.
    robots: { index: false, follow: false },
    other: {
      ...(metaTags ? { "meta-tags": metaTags } : {}),
      ...(breadcrumb ? { breadcrumb } : {}),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

const TradeIntelligencePage = () => {
  return <TradeIntelligenceContainer />;
};

export default TradeIntelligencePage;
