import React from "react";
import Button from "../../common/Button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { cn, wrapTagWithContainer } from "@/utils/helpers";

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
  const { historicalPriceTrend } = usePriceTrendProduct();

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
    return (
      <div className={`w-full bg-gray-1 py-8 space-y-10`}>
        <div ref={ref}>
          <div className={`space-y-4 stn-pad-x`}>
            {historicalPriceTrend.map((data, index: number) => {
              const isOpen = openIndex === index;
              const newDescription = wrapTagWithContainer(
                (!!data.description ? data.description : "") as string,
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
                  <Button
                    onClick={() => handleAccordionClick(index)}
                    classNames={`w-full text-left px-6 pt-3 pb-3  ${
                      isOpen
                        ? "bg-purple-dark-1 text-white"
                        : "bg-white border-l-[10px] border-purple-dark-1 text-purple-dark-1"
                    }`}
                    label={
                      <div className="w-full flex items-center justify-between relative">
                        <div>
                          <h3 className="text-[25px] md:text-3xl font-normal">
                            <span
                              className={`font-medium ${isOpen ? "text-white" : "text-purple-1"}`}
                            >
                              {data.sub_title}
                            </span>
                            {/* SEO (2026-05-28): keep this space as its OWN text
                                node directly inside <h3>, not trailing inside the
                                previous span. Heading scrapers that join child
                                textContent without separators were producing
                                "Q4 2025Ammonia Price Trend"; a top-level space
                                node guarantees one space in the joined string. */}
                            {" "}
                            <span
                              className={`block font-body text-lg font-normal mt-1 ${
                                isOpen ? "text-gray-5" : "text-black-3-1"
                              }`}
                            >
                              {" "}{data.title}
                            </span>
                          </h3>
                        </div>

                        <div className="absolute  right-0">
                          {isOpen ? (
                            <ChevronUp className="w-7 h-7 rounded-full border border-white stroke-white" />
                          ) : (
                            <ChevronDown className="w-7 rounded-full h-7 border border-dark-purple-1 stroke-dark-purple-1" />
                          )}
                        </div>
                      </div>
                    }
                  />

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
