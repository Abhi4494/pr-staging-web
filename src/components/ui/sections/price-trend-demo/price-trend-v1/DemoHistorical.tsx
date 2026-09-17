"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { wrapTagWithContainer } from "@/utils/helpers";

type Row = Record<string, string>;

export default function DemoHistorical({
  productName,
  items,
}: {
  productName: string;
  items: Row[];
}) {
  const [openIndex, setOpenIndex] = useState(0);
  if (!items || items.length === 0) return null;

  return (
    <section id="pt-historical" className="scroll-mt-28">
      <h2 className="text-2xl md:text-3xl font-medium text-purple-1 mb-4">
        {productName} Historical Price Trends
      </h2>
      <div className="space-y-3">
        {items.map((row, index) => {
          const isOpen = openIndex === index;
          const html = wrapTagWithContainer(row.description || "", "table");
          return (
            <div
              key={index}
              className={`rounded-lg border border-gray-4 overflow-hidden ${
                isOpen ? "bg-[#2B0064]" : "bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left ${
                  isOpen ? "text-white" : "text-purple-1"
                }`}
              >
                <span className="font-medium">
                  {row.sub_title}{" "}
                  <span className="ml-1 font-normal opacity-70">
                    {row.title}
                  </span>
                </span>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0" />
                )}
              </button>
              {isOpen ? (
                <div
                  className="historical-price-trend-container bg-white px-5 pb-5 text-black-2"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
