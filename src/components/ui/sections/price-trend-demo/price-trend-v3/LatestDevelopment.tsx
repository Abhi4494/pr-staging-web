import Link from "next/link";
import { ArrowRight } from "lucide-react";

const NEWS = [
  {
    date: "Sep 13, 2026: BASF Raises MDI and TDI Prices in ASEAN and South Asia",
    body: "BASF has increased prices for its Lupranate MDI and Lupranate TDI products in ASEAN and South Asia markets, citing rising raw material, transportation, and energy costs as key drivers. The price hike takes effect immediately or as existing contract terms permit, signaling sustained upward cost pressure in the isocyanates supply chain.",
  },
  {
    date: "Sep 12, 2026: IEA Cuts Oil Demand Forecast",
    body: "The IEA sharply lowered its 2026 global oil demand outlook, citing the escalating Mideast conflict and elevated energy prices. The agency now projects a significantly steeper year-on-year decline in consumption than previously forecast, warning that market tightening and demand destruction are accelerating.",
  },
];

export default function LatestDevelopment() {
  return (
    <section className="mb-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">1,3-Butadiene Latest Development</h2>
      <div className="grid gap-5 mt-6">
        {NEWS.map((item) => (
          <div key={item.date} className="rounded-2xl bg-white border border-gray-4 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
            <p className="font-semibold text-purple-2">{item.date}</p>
            <p className="text-gray-6 text-sm leading-7 mt-4">{item.body}</p>
          </div>
        ))}
      </div>
      <Link href="#news" className="inline-flex items-center gap-1 font-semibold text-purple-1 mt-5">
        View More
        <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
