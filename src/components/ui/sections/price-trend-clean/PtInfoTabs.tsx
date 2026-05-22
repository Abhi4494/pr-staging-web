"use client";
// ============================================================================
// PtInfoTabs — the 3 static "what's in the database" tabs
// (Historical Price Trends / Analysis Covered / Region Covered)
// ----------------------------------------------------------------------------
// Standalone re-build of ProcurementBasement's ProcurementTabs. We do NOT
// import the original because ProcurementBasement → PriceTrendDetailPageContainer
// → PriceCarousel → Swiper (the whole heavy client tree), which would drag
// Swiper back into this route. This island is self-contained.
//
// CLS-safe: every tab body is a FIXED-height block (md:h-[340px]); switching
// tabs swaps content of equal height, and tab switching is a user interaction
// anyway (excluded from CLS). Images use `fill` inside fixed-height boxes.
// ============================================================================
import React, { useState } from "react";
import Image from "next/image";

const TABS = [
  { id: 1, label: "Historical Price Trends" },
  { id: 2, label: "Analysis Covered" },
  { id: 3, label: "Region Covered" },
];

const ANALYSIS_POINTS = [
  "Historical Price Trends — Region & Country Level",
  "Price Forecast",
  "Supply Demand Drivers",
  "Key Players",
  "Applications",
];

export default function PtInfoTabs() {
  const [active, setActive] = useState(1);
  return (
    <div className="mx-auto mt-10 max-w-5xl rounded-3xl bg-white px-4 py-6">
      <div className="space-y-10">
        <nav className="flex justify-center">
          <ul className="flex flex-wrap items-center justify-center gap-2 px-2 py-2">
            {TABS.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => setActive(t.id)}
                  className={`rounded-lg px-4 py-2 text-base transition-colors ${
                    active === t.id ? "bg-purple-1 text-white" : "text-gray-6 hover:text-purple-1"
                  }`}
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-2 md:h-[340px]">
          {active === 1 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-4">
                {[
                  { src: "/price-trend-products/month.webp", label: "Monthly Prices" },
                  { src: "/price-trend-products/quarter.webp", label: "Quarterly Prices" },
                ].map((c) => (
                  <div key={c.label} className="relative h-[160px] overflow-hidden rounded-xl">
                    <Image src={c.src} alt={c.label} fill sizes="(max-width: 768px) 92vw, 480px" className="object-cover" />
                    <h3 className="main-inter absolute left-4 top-4 z-10 stn-h3 font-medium text-purple-1">
                      {c.label}
                    </h3>
                  </div>
                ))}
              </div>
              <div className="relative h-[336px] overflow-hidden rounded-xl">
                <Image src="/price-trend-products/year.webp" alt="Yearly Prices" fill sizes="(max-width: 768px) 92vw, 480px" className="object-cover" />
                <h3 className="main-inter absolute left-4 top-4 z-10 stn-h3 font-medium text-purple-1">
                  Yearly Prices
                </h3>
              </div>
            </div>
          )}

          {active === 2 && (
            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
              <div className="flex w-full flex-col gap-3">
                {ANALYSIS_POINTS.map((text) => (
                  <div
                    key={text}
                    className="rounded-lg bg-gray-4 px-5 py-4 text-sm font-medium text-purple-1 md:text-lg"
                  >
                    {text}
                  </div>
                ))}
              </div>
              <div className="relative h-[348px] w-full overflow-hidden rounded-xl">
                <Image src="/price-trend-products/analysis-covered.webp" alt="Analysis chart" fill sizes="(max-width: 768px) 92vw, 480px" className="object-cover" />
              </div>
            </div>
          )}

          {active === 3 && (
            <div className="relative flex items-center justify-center">
              <Image
                src="/price-trend-products/map.webp"
                alt="Regions covered map"
                width={708}
                height={335}
                className="h-auto w-full max-w-[708px] object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
