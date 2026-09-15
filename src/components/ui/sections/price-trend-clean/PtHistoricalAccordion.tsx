"use client";
// ============================================================================
// PtHistoricalAccordion — single-open accordion for Historical Price Trends
// ----------------------------------------------------------------------------
// ROLLED BACK (2026-05-22, user request) to the production design from
// price-trend-products/HistoricalPriceTrend (single-open: clicking one item
// auto-closes the previously-open one; #2B0064 open card + chevron toggle +
// scroll-position restoration). That design was AUDITED as CWV-neutral:
//   • CLS — item 0 opens at SSR (its body ships in the server HTML); every
//     expand/collapse is interaction-triggered, so the shift carries
//     `hadRecentInput` and is excluded from CLS. Closed items render NO body.
//   • INP — handler does one layout read + setState + a single rAF scroll
//     restore. Cheap.
//   • LCP — far below the fold, text-only; never the LCP element.
//
// DELTA vs the production original (per the same request): the description body
// is rendered through `.pt-clean-prose` instead of the old
// `historical-price-trend-container` + `cn("p", …)` — so the CURRENT table CSS
// (white-on-dark-purple sticky header, capped-height scroll) and the CURRENT
// typography are kept, not the previous ones.
// ============================================================================
import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { isArrayValidAndNotEmpty, wrapTagWithContainer } from "@/utils/helpers";

type HistoricalItem = { title?: string; sub_title?: string; description?: string };

export default function PtHistoricalAccordion({
  productName,
  items,
}: {
  productName?: string;
  items: HistoricalItem[];
}) {
  // index 0 open by default → latest-year body is in the SSR payload (SEO),
  // older years stay collapsed and gated behind a click (kept out of SSR).
  const [openIndex, setOpenIndex] = React.useState(0);

  // One ref per item so we can pin the clicked card's on-screen position when
  // its body expands/collapses (prevents the page from "jumping").
  const accordionRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const handleAccordionClick = (index: number) => {
    const isCurrentlyOpen = openIndex === index;
    const clickedElement = accordionRefs.current[index];

    if (!clickedElement) {
      setOpenIndex(isCurrentlyOpen ? -1 : index);
      return;
    }

    // Remember where the clicked card sits in the document before the toggle.
    const scrollY = window.scrollY;
    const elementTopBefore = clickedElement.getBoundingClientRect().top + scrollY;

    // Single-open: opening another item closes the previous one automatically.
    setOpenIndex(isCurrentlyOpen ? -1 : index);

    // After the DOM reflows, nudge the scroll so the clicked card stays put.
    requestAnimationFrame(() => {
      const elementTopAfter = clickedElement.getBoundingClientRect().top + window.scrollY;
      const scrollDiff = elementTopAfter - elementTopBefore;
      window.scrollTo({ top: scrollY + scrollDiff, behavior: "instant" as ScrollBehavior });
    });
  };

  if (!isArrayValidAndNotEmpty(items)) return null;

  return (
    <section
      id="pt-historical"
      className="w-full scroll-mt-[100px] space-y-6 bg-gray-1 py-8"
    >
      {/* Keyword-rich section heading (2026-09-15) — restates the product name
          instead of a bare "Historical Price Trends" label, matching the
          expertmarketresearch.com pattern of repeating the product name in
          every H2 to cover more distinct query shapes. */}
      <h2 className="stn-h2 stn-pad-x font-light text-purple-1">
        {productName ? `${productName} ` : ""}Historical Price Trends
      </h2>
      <div className="space-y-4 stn-pad-x">
        {items.map((data, index) => {
          const isOpen = openIndex === index;
          const body = wrapTagWithContainer((data.description || "") as string, "table");
          return (
            <div
              key={index}
              ref={(el) => {
                accordionRefs.current[index] = el;
              }}
              className={`relative overflow-hidden rounded-lg border border-gray-4 transition-all duration-300 ${
                isOpen
                  ? "bg-[#2B0064] text-white"
                  : "border-[#E7E7FB] bg-white text-[#2B0064] shadow-[1px_2px_4px_0px_rgba(235,239,255,1.00)]"
              }`}
            >
              <button
                type="button"
                onClick={() => handleAccordionClick(index)}
                aria-expanded={isOpen}
                className={`w-full px-6 py-3 text-left ${
                  isOpen
                    ? "bg-purple-dark-1 text-white"
                    : "border-l-[10px] border-purple-dark-1 bg-white text-purple-dark-1"
                }`}
              >
                <div className="relative flex w-full items-center justify-between">
                  <div>
                    <h3 className="text-[25px] font-normal md:text-3xl">
                      <span
                        className={`font-medium ${isOpen ? "text-white" : "text-purple-1"}`}
                      >
                        {data.sub_title}
                      </span>
                      <span
                        className={`mt-1 block font-body text-lg font-normal ${
                          isOpen ? "text-gray-5" : "text-black-3-1"
                        }`}
                      >
                        {data.title}
                      </span>
                    </h3>
                  </div>

                  <div className="absolute right-0">
                    {isOpen ? (
                      <ChevronUp className="h-7 w-7 rounded-full border border-white stroke-white" />
                    ) : (
                      <ChevronDown className="h-7 w-7 rounded-full border border-dark-purple-1 stroke-dark-purple-1" />
                    )}
                  </div>
                </div>
              </button>

              {/* Body collapses to max-h-0 when closed; the description HTML is
                  only mounted while open (SEO + lighter DOM). Wrapped in
                  `.pt-clean-prose` → CURRENT table CSS + typography. */}
              <div
                className={`overflow-hidden bg-white transition-all duration-300 ease-in-out ${
                  isOpen ? "px-6 pb-4 pt-5" : "max-h-0"
                }`}
              >
                {isOpen && (
                  <div
                    className="pt-clean-prose"
                    dangerouslySetInnerHTML={{ __html: body }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
