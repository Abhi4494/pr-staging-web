// Standalone, NOINDEX replica of the Flowstep-generated "Screen 1" design
// (long-form 1,3-Butadiene price-trend RD article) for design review. Static
// demo content only — not wired to the price-trends API. Lives in its own
// (price-trends-v3) route group (see ../layout.tsx) so it ships its own
// header/footer instead of the real site chrome.
import type { Metadata } from "next";
import PriceTrendsV3Page from "@/components/ui/sections/price-trend-demo/price-trend-v3/PriceTrendsV3Page";

export const metadata: Metadata = {
  title: "1,3-Butadiene Price Trends (Flowstep Replica)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PriceTrendsV3Page />;
}
