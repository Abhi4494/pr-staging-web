"use client";

import { useEffect, useState } from "react";
import Btn from "../../common/Btn";

type SectionLink = {
  index: number;
  secId: string;
  label: string;
  isActive?: boolean;
  // onclick?: () => void;
};

// interface SectionLinksProps {
//     seclinks: SectionLink[];
//     // onSectionClick: (secId: string) => void;
//     // activeSec: string;
// }

function SectionLinks({ seclinks }: { seclinks: SectionLink[] }) {
  const [activeSec, setActiveSec] = useState("");

  function handleSectionClick(secId: string) {
    setActiveSec(secId);

    // Scroll to section using ref-like approach
    const section = document.getElementById(secId);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  // Observe section visibility
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    seclinks.forEach((link) => {
      const section = document.getElementById(link.secId);
      if (!section) return;

      // const height = section.getBoundingClientRect().height;

      // // Dynamic threshold logic
      // let threshold = 0.6;
      // if (height > 768) {
      //   threshold = 0.4;
      // }
      // if (height > 1200) {
      //   threshold = 0.1;
      // }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSec(entry.target.id);
            }
          });
        },
        // {
        //   threshold,
        // }
        {
          root: null,
          rootMargin: "-50% 0px -50% 0px", // trigger when element crosses the middle of viewport
          threshold: 0,
        }
      );

      observer.observe(section);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [seclinks]);

  return (
    <>
      <section className="internal-nav-links mb-0 pb-4 sticky top-[76px] z-50 ">
        <div className="nav-links-group sec-nav-gradient px-[36px] tab-sm:px-4">
          <div className="flex mob-xs:gap-2 tab-lg:justify-between md:gap-2 overflow-x-auto scrollbar-hide truncate" //mob-md:flex-col
          >
            {seclinks?.map((link) => (
              <Btn
                key={link.index}
                type="button"
                pressScale={0.98}
                className={`lg:flex-1 flex justify-center gradient-border whitespace-nowrap cursor-pointer ${
                  activeSec === link.secId
                    ? "gradient-border-active text-purple-2"
                    : "text-black-1"
                }`}
                onClick={() => handleSectionClick(link.secId)}
              >
                <span className="md:py-4 py-2 ">{link.label}</span>
              </Btn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default SectionLinks;

{
  /* <div className="flex">
  <button
    id="product-overview-section"
    className={`flex-1 text-center gradient-border ${activeSec && "gradient-border-active"}`}
    onClick={(event) => handleSectionClick(event)}
  >
    <span>Product Overview</span>
  </button>
  <button
    id="application-section"
    className={`flex-1 text-center gradient-border ${activeSec && "gradient-border-active"}`}
  >
    <span>Application</span>
  </button>
  <button
    id="manufacturing-details-section"
    className={`flex-1 text-center gradient-border ${activeSec && "gradient-border-active"}`}
  >
    <span>Manufacturing Details</span>
  </button>
  <button
    id="reports-section"
    className={`flex-1 text-center gradient-border ${activeSec && "gradient-border-active"}`}
  >
    <span>Reports</span>
  </button>
  <button
    id="pricing-details-section"
    className={`flex-1 text-center gradient-border ${activeSec && "gradient-border-active"}`}
  >
    <span>Pricing Details</span>
  </button>
</div> */
}
