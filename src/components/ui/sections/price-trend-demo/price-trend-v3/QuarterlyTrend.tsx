import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const REGIONS = [
  {
    title: "Asia",
    body: "Q4 2024 witnessed volatility in the Asia 1,3-Butadiene market. Prices remained stable in October before declining in November, followed by a rebound in late December. Tightening Chinese port inventories and improving demand supported the recovery, while Southeast Asian markets broadly moved in correlation with China.",
  },
  {
    title: "Europe",
    body: "European pricing remained stable through Q4’24 as supply and demand stayed balanced. Automotive and construction demand provided support, while energy costs and naphtha prices influenced production economics. Tire manufacturing demand remained resilient despite scheduled maintenance at several facilities.",
  },
  {
    title: "North America",
    body: "North American prices showed resilience and gradually ascended during the quarter. Automotive and EV demand supported consumption, while supply remained adequate. Tire and construction demand provided a firm base, although election-related trade caution influenced buying decisions.",
  },
  {
    title: "Analyst Insight",
    body: "According to Procurement Resource, the global Butadiene market is expected to maintain its upward momentum, primarily driven by supply tightness and recovering downstream demand. However, geopolitical uncertainties and potential economic headwinds could introduce volatility in the market dynamics.",
  },
];

export default function QuarterlyTrend() {
  return (
    <section className="mb-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">1,3-Butadiene Price Trend Q4 2024</h2>
      <div className="text-gray-6 text-sm leading-8 mt-6">
        {REGIONS.map((region) => (
          <div key={region.title} className="mb-6 last:mb-0">
            <h3 className="font-bold text-lg text-foreground">{region.title}</h3>
            <p>{region.body}</p>
          </div>
        ))}
      </div>
      <Link href="#report" className="inline-flex items-center gap-1 font-semibold text-purple-1 mt-5">
        1,3-Butadiene Manufacturing Plant Project Report
        <ArrowUpRight className="size-4" />
      </Link>
    </section>
  );
}
