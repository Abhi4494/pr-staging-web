import React from "react";
// import Button from "../../common/Button"; // unused since the accordion header moved to <h3><Btn> (W3C) — kept per repo rule
import Btn from "../../common/Btn";
import { ChevronDown, ChevronUp } from "lucide-react";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { cn, wrapTagWithContainer } from "@/utils/helpers";
import { cleanCmsHtml } from "@/utils/cleanCmsHtml";

// "Show only the last year, rest behind Show More" (2026-07-17, Akanksha's ask).
// The "how many cards show before Show More" decision lives in
// ./historical-visibility/* — ONE module per strategy (firstN / rollingWindow /
// calendarYear), selected by a single active export in that folder's index.ts.
// The module split makes it TREE-SHAKEABLE: only the active strategy (+ any
// helpers it alone imports) ships; the inactive ones drop to zero bytes. To
// switch strategy, edit the active export in ./historical-visibility/index.ts.
// (Was an inline switch block + date helpers here pre-refactor — relocated,
// identical logic; recover from git history if needed.)
import { getInitialVisibleCount } from "./historical-visibility";

type Props = {
  ref?: React.Ref<HTMLDivElement>;
};

function HistoricalPriceTrend({ ref }: Props) {
  // SEO (2026-05-21): keep the FIRST item open by default (index 0 = latest
  // year). Googlebot reads the server-rendered HTML, so item 0's description
  // ships in the SSR payload and Google can quote the *latest-year* data in the
  // search snippet — which is what we want. Every other item (older historical
  // years) stays collapsed AND its description is gated behind a click (see the
  // `{isOpen && ...}` render below); Googlebot never clicks, so the historical
  // years never reach the SSR payload and can't be pulled into the snippet.
  const [openIndex, setOpenIndex] = React.useState(0);
  const { historicalPriceTrend, nowTs } = usePriceTrendProduct();

  // "Show only the last year, rest behind Show More" (2026-07-17). Collapsed by
  // default; the toggle reveals the full history. See the strategy block +
  // getInitialVisibleCount() at the top of this file for how the default count
  // is derived (rolling-window today, swappable to calendar-year / first-n).
  const [showAll, setShowAll] = React.useState(false);

  // Newest-first prefix that stays visible before Show More. The concrete
  // strategy is resolved at the import (./historical-visibility) — this call
  // site is strategy-agnostic. Memoized on the list + server "now" so it's a
  // single stable value across SSR + hydration (nowTs is server-frozen → no
  // cutoff drift → no un-gated layout shift). `nowTs` is ignored by the first-n
  // strategy but kept in the signature for the date-based ones.
  const initialVisibleCount = React.useMemo(
    () => getInitialVisibleCount(historicalPriceTrend ?? [], nowTs),
    [historicalPriceTrend, nowTs],
  );

  // Create refs for each accordion item
  const accordionRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  // Handle accordion click - maintain scroll position
  const handleAccordionClick = (index: number) => {
    const isCurrentlyOpen = openIndex === index;
    const clickedElement = accordionRefs.current[index];

    if (!clickedElement) {
      setOpenIndex(isCurrentlyOpen ? -1 : index);
      return;
    }

    // Get the current scroll position
    const scrollY = window.scrollY;

    // Get position of clicked element relative to viewport
    const rect = clickedElement.getBoundingClientRect();
    const elementTopRelativeToScroll = rect.top + scrollY;

    // Update state
    setOpenIndex(isCurrentlyOpen ? -1 : index);

    // After DOM updates, restore scroll position to keep clicked element in same place
    requestAnimationFrame(() => {
      const newRect = clickedElement.getBoundingClientRect();
      const newElementTopRelativeToScroll = newRect.top + window.scrollY;

      // Calculate difference and adjust scroll
      const scrollDiff = newElementTopRelativeToScroll - elementTopRelativeToScroll;
      window.scrollTo({
        top: scrollY + scrollDiff,
        behavior: 'instant'
      });
    });
  };

  if (historicalPriceTrend && historicalPriceTrend.length > 0) {
    // Collapsed view = the newest `initialVisibleCount` cards (a latest-first
    // prefix, so accordion indices stay identical whether sliced or full).
    // Expanded view = the entire history. `hasHidden` gates the Show More
    // toggle so it only appears when there is actually more to reveal.
    const visibleItems = showAll
      ? historicalPriceTrend
      : historicalPriceTrend.slice(0, initialVisibleCount);
    const hasHidden = historicalPriceTrend.length > initialVisibleCount;

    return (
      <div className={`w-full bg-gray-1 py-8 space-y-10`}>
        <div ref={ref}>
          <div className={`space-y-4 stn-pad-x`}>
            {/* Iterate the sliced list (was `historicalPriceTrend.map(...)`
                pre-2026-07-17). `visibleItems` is always a latest-first prefix,
                so `index` still lines up with `openIndex` / `accordionRefs`. */}
            {visibleItems.map((data, index: number) => {
              const isOpen = openIndex === index;
              const newDescription = wrapTagWithContainer(
                cleanCmsHtml(!!data.description ? data.description : "") as string,
                "table",
              );
              return (
                <div
                  key={index}
                  ref={(el) => {
                    accordionRefs.current[index] = el;
                  }}
                  className={`relative border border-gray-4 rounded-lg  overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-[#2B0064] text-white"
                      : "bg-white border shadow-[1px_2px_4px_0px_rgba(235,239,255,1.00)] border-[#E7E7FB] text-[#2B0064]"
                  }`}
                >
                  {/* W3C: the shared <Button> wraps its label in a <span> inside
                      a <button>, so the <div>/<h3> label was invalid in both.
                      Same accordion pattern as ProductFaqs: <button> inside the
                      <h3> (heading text/SEO unchanged), phrasing-only content
                      inside the button. Classes are carried over 1:1.
                      OLD (preserved per repo rule "never delete old code"):
                        <Button onClick={...} classNames={...} label={<div …><div><h3>…</h3></div><div …>chevron</div></div>} /> */}
                  <h3 className="w-full">
                    <Btn
                      type="button"
                      onClick={() => handleAccordionClick(index)}
                      className={`block w-full text-left px-6 pt-3 pb-3  ${
                        isOpen
                          ? "bg-purple-dark-1 text-white"
                          : "bg-white border-l-[10px] border-purple-dark-1 text-purple-dark-1"
                      }`}
                    >
                      <span className="w-full flex items-center justify-between relative">
                        <span className="text-[25px] md:text-3xl font-normal">
                          <span
                            className={`font-medium ${isOpen ? "text-white" : "text-purple-1"}`}
                          >
                            {data.sub_title}
                          </span>
                          {/* SEO (2026-05-28): keep this space as its OWN text
                              node directly inside the heading, not trailing
                              inside the previous span. Heading scrapers that
                              join child textContent without separators were
                              producing "Q4 2025Ammonia Price Trend"; a
                              top-level space node guarantees one space. */}
                          {" "}
                          <span
                            className={`block font-body text-lg font-normal mt-1 ${
                              isOpen ? "text-gray-5" : "text-black-3-1"
                            }`}
                          >
                            {" "}{data.title}
                          </span>
                        </span>

                        <span className="absolute  right-0">
                          {isOpen ? (
                            <ChevronUp className="w-7 h-7 rounded-full border border-white stroke-white" />
                          ) : (
                            <ChevronDown className="w-7 rounded-full h-7 border border-dark-purple-1 stroke-dark-purple-1" />
                          )}
                        </span>
                      </span>
                    </Btn>
                  </h3>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "py-0 px-6" : "max-h-0"
                    } bg-white`}
                  >
                    {/* SEO (2026-05-21): the description HTML is now injected
                        ONLY when the item is open (`isOpen &&`), instead of
                        always rendering it and hiding with `max-h-0`. Previously
                        the full historical-price-trend description (including the
                        big tables) sat in the DOM on page load for every item,
                        so Google could pull old-year data into the snippet.
                        Gating it behind the user click keeps it out of the
                        server HTML and out of Googlebot's reach (it never
                        clicks). Old always-rendered version preserved below. */}
                    {/* <div
                      className={`${cn(
                        "p",
                        ["text-base md:text-lg text-black-2 leading-relaxed"],
                        "direct",
                      )} historical-price-trend-container`}
                      dangerouslySetInnerHTML={{ __html: newDescription }}
                    ></div> */}
                    {isOpen && (
                      <div
                        className={`${cn(
                          "p",
                          ["text-base md:text-lg text-black-2 leading-relaxed"],
                          "direct",
                        )} historical-price-trend-container`}
                        dangerouslySetInnerHTML={{ __html: newDescription }}
                      ></div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Show More / Show Less toggle (2026-07-17). Rendered only when the
                collapsed view actually hides cards. The expand is USER-CLICK
                initiated, so its layout growth is excluded from field CLS (CrUX
                ignores shifts within 500ms of input) — unlike an auto/IO mount,
                this is CLS-safe by construction.
                NOTE: label is English-only for now. If the localized route needs
                a translated toggle, add a `showMore`/`showLess` key to
                PriceTrendsStaticWords and read it from context here. */}
            {hasHidden && (
              <div className="flex justify-center pt-2">
                <Btn
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  aria-expanded={showAll}
                  pressScale={0.97}
                  // Solid-purple CTA matching the site's "View Detail
                  // Methodology" button on this same page (bg-purple-1 →
                  // hover:bg-purple-2). Replaces the earlier white/outline pill
                  // that had poor contrast on the light gray-1 section bg and a
                  // near-invisible hover state (2026-07-17 feedback).
                  className="inline-flex items-center gap-2 rounded-full bg-purple-1 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-purple-2 md:text-lg"
                >
                  {showAll ? "Show Less" : "Show More"}
                  {showAll ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </Btn>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default HistoricalPriceTrend;

{
  /* <div
  className={`transition-all duration-300 ease-in-out overflow-hidden ${
    isOpen ? "max-h-[500px] py-6 px-6" : "max-h-0"
  } bg-white`}
>
  {Object.entries(data.content).map(([region, desc]) => (
    <div key={region} className="mb-4">
      <h4 className="md:text-3xl text-lg  font-normal text-purple-1">
        {region}
      </h4>
      <hr className="my-3 border-gray-200" />
      <p className="text-base md:text-lg text-black-2  leading-relaxed">
        {desc}
      </p>
    </div>
  ))}
</div> */
}
