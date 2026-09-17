import { Check } from "lucide-react";

const CHECKLIST = [
  "Price trends across diverse categories and products",
  "Grade-specific chemical coverage",
  "Robust historical datasets",
  "News, policy updates and price drivers",
  "Short-term and long-term outlooks and forecasts",
  "Supply-demand and capacity analysis",
];

export default function ConversionBand() {
  return (
    <section id="contact" className="bg-dark-purple-1 text-white px-6 md:px-12 py-16">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="font-bold text-3xl">
            Unlock full access to Procurement Resource&apos;s price databases, interactive
            charts, and short-term forecasts for thousands of commodities.
          </h2>
          <p className="text-purple-lg leading-8 mt-5">
            Elevate your sourcing decisions by comparing prices across regions, downloading
            historical data, and layering in analyst-backed insights, all with our flexible
            plans that scale as your portfolio grows.
          </p>
          <button className="font-semibold bg-white text-purple-2 rounded-lg px-6 py-3 mt-6 hover:opacity-90 transition-opacity">
            Contact Us
          </button>
        </div>
        <div className="rounded-2xl bg-purple-1 p-8">
          <h2 className="font-bold text-2xl">Price Trend Dashboard - What&apos;s Included</h2>
          <ul className="text-sm mt-5 space-y-3">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex gap-2">
                <Check className="size-4 mt-0.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <button className="font-semibold bg-white text-purple-2 rounded-lg px-6 py-3 mt-6 hover:opacity-90 transition-opacity">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}
