"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const EXPANDED_BODY = (
  <>
    <p>
      <strong className="text-foreground">Asia: </strong>
      Asian prices experienced fluctuations in Q3 2024, with supply constraints, changing
      crude oil values, and downstream demand influencing the market.
    </p>
    <p className="mt-3">
      <strong className="text-foreground">Europe: </strong>
      European prices reflected balanced supply-demand conditions, energy costs, and
      automotive-sector consumption.
    </p>
    <p className="mt-3">
      <strong className="text-foreground">North America: </strong>
      North American prices remained supported by steady demand from tire, automotive, and
      construction applications.
    </p>
  </>
);

const COLLAPSED = [
  "Q2 2024 1,3-Butadiene Price Trend",
  "Q1 2024 1,3-Butadiene Price Trend",
  "H2 2023 1,3-Butadiene Price Trend",
];

export default function HistoricalAccordion() {
  const [open, setOpen] = useState<string | null>("Q3 2024 1,3-Butadiene Price Trend");

  const rows = ["Q3 2024 1,3-Butadiene Price Trend", ...COLLAPSED];

  return (
    <div id="historical" className="mt-6">
      {rows.map((title) => {
        const isOpen = open === title;
        return (
          <div key={title} className="mb-3">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : title)}
              className="w-full flex justify-between items-center font-semibold text-left rounded-xl border border-gray-4 p-5 hover:border-purple-1 transition-colors"
            >
              {title}
              {isOpen ? <ChevronDown className="size-5" /> : <ChevronRight className="size-5" />}
            </button>
            {isOpen && (
              <div className="rounded-xl bg-gray-1 text-gray-6 text-sm leading-7 p-6 mt-3">
                {title === "Q3 2024 1,3-Butadiene Price Trend" ? EXPANDED_BODY : null}
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        className="font-semibold text-purple-1 border border-purple-1 rounded-lg px-5 py-3 hover:bg-purple-1 hover:text-white transition-colors"
      >
        Show More
      </button>
    </div>
  );
}
