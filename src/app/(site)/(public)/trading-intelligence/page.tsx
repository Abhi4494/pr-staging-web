// ============================================================================
// /trading-intelligence  —  client-facing video showcase landing page
// ----------------------------------------------------------------------------
// Created 2026-05-22 to host a marketing/walkthrough video for a client demo.
// Lives under (site)/(public) so it inherits the standard header + footer
// chrome. The page itself is a thin server shell; all visuals live in
// TradingIntelligenceContainer (client component — it owns the <video> play
// state). The actual video CDN link is pending — see the VIDEO_SRC swap point
// at the top of TradingIntelligenceContainer.tsx.
//
// SEO: noindex/nofollow — this is a demo surface, not meant for organic search.
// ============================================================================

import TradingIntelligenceContainer from "@/components/ui/sections/trading-intelligence/TradingIntelligenceContainer";

// Generic, video-agnostic metadata — the video subject can be anything, so the
// title/description say nothing about it. Kept noindex/nofollow regardless.
export const metadata = {
  title: "Video | Procurement Resource",
  description: "Watch the video.",
  robots: { index: false, follow: false },
};

const TradingIntelligencePage = () => {
  return <TradingIntelligenceContainer />;
};

export default TradingIntelligencePage;
