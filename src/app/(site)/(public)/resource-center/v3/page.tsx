// NOINDEX replica of the Flowstep-generated "Screen 1" design (long-form
// 1,3-Butadiene price-trend RD article) for design review. Static demo
// content only — not wired to the price-trends API. Sibling of ../v1/[slug]
// and ../v2 for side-by-side redesign comparison.
// see note 1
import type { Metadata } from "next";
import PriceTrendsV3Page from "@/components/ui/sections/price-trend-demo/price-trend-v3/PriceTrendsV3Page";

export const metadata: Metadata = {
  title: "1,3-Butadiene Price Trends (Flowstep Replica)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PriceTrendsV3Page />;
}

/* NOTES
[1] Moved 2026-09-17 from the standalone (price-trends-v3) route group at
    /price-trends-v3 to /resource-center/v3, to sit alongside v1 and v2 under
    one URL scheme. That route group shipped its own header (Header.tsx)
    because it had no real site chrome to inherit; here it does (PublicChrome,
    via the (public) layout), so PriceTrendsV3Page no longer renders Header —
    see PriceTrendsV3Page.tsx note 1. Header.tsx itself is left on disk,
    unused, as the rollback path.
*/
