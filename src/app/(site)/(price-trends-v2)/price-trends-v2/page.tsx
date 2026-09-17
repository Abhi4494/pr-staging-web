// Standalone, NOINDEX pixel-fidelity replica of a Figma prototype
// (https://spice-poll-97219380.figma.site/#pricing) for design review. Static
// demo content only — not wired to the price-trends API. Lives in its own
// (price-trends-v2) route group (see ../layout.tsx) so it ships its own dark
// top bar / header / footer instead of the real site chrome.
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
