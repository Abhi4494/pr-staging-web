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
// SEO: noindex/nofollow — this is a demo surface, not meant for organic search.
// ============================================================================

import TradeIntelligenceContainer from "@/components/ui/sections/trade-intelligence/TradeIntelligenceContainer";

// Generic, video-agnostic metadata — the video subject can be anything, so the
// title/description say nothing about it. Kept noindex/nofollow regardless.
export const metadata = {
  title: "Video | Procurement Resource",
  description: "Watch the video.",
  robots: { index: false, follow: false },
};

const TradeIntelligencePage = () => {
  return <TradeIntelligenceContainer />;
};

export default TradeIntelligencePage;
