// NOINDEX pixel-fidelity replica of a Figma prototype
// (https://spice-poll-97219380.figma.site/#pricing) for design review. Static
// demo content only — not wired to the price-trends API. Sibling of
// ../v1/[slug] and ../v3 for side-by-side redesign comparison.
// see note 1
import "./_components/price-trends-v2.css";
import type { Metadata } from "next";
import PriceTrendsV2Page from "@/components/ui/sections/price-trend-demo/price-trend-v2/PriceTrendsV2Page";

export const metadata: Metadata = {
  title: "1,3-Butadiene Price Trends (Figma Replica)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PriceTrendsV2Page />;
}

/* NOTES
[1] Moved 2026-09-17 from the standalone (price-trends-v2) route group at
    /price-trends-v2 to /resource-center/v2, to sit alongside v1 and v3 under
    one URL scheme. That route group shipped its own dark top bar + header
    (TopChrome.tsx) because it had no real site chrome to inherit; here it
    does (PublicChrome, via the (public) layout), so PriceTrendsV2Page no
    longer renders TopChrome — see PriceTrendsV2Page.tsx note 1. TopChrome.tsx
    itself is left on disk, unused, as the rollback path.
*/
