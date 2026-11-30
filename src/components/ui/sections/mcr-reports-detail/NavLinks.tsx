"use client";

import React from "react";
// import { ReportSummary } from "./MCRReportsContainerPage";
import { usePathname, useRouter } from "next/navigation";
import Btn from "@/components/ui/common/Btn";
// OLD (commented per memory rule "never delete old code"): ReportDetails was
// imported only to read `context.slug` for the hardcoded `/reports/${slug}`
// URL reconstruction in handleButtonClick. That reconstruction dropped the
// language prefix and bounced localized tab clicks back to the EN tree (bug
// 2026-06-02). Now that we navigate via link.href directly, the context — and
// this import — are no longer needed here.
// import { ReportDetails } from "./MCRReportsContainerPage";
// import { useRouter } from "next/router";

export type SectionLink = {
  index: number;
  href: string;
  label: string;
  isActive?: boolean;
  tab: string;
};

function NavLinks({ seclinks }: { seclinks: SectionLink[] }) {
  // OLD (commented per memory rule "never delete old code"): context was used
  // ONLY to read `slug` for the hardcoded URL reconstruction in
  // handleButtonClick (now removed — we navigate via link.href).
  //   const context = React.useContext(ReportDetails);
  const pathName = usePathname();

  const router = useRouter(); // Get the router object

  const linkRefs = React.useRef(
    seclinks.map(() => React.createRef<HTMLButtonElement>()),
  );

  function handleScrollIntoView(idx: number) {
    linkRefs.current[idx].current?.scrollIntoView({
      behavior: "smooth", // Smooth scrolling
      block: "nearest", // Center the tab vertically within the container
      inline: "center", // Center the tab horizontally
    });
  }

  // Navigate to the tab's OWN pre-built href (2026-06-02 fix). `link.href` is
  // already the full, language-correct path in BOTH trees — EN
  // `/reports/{slug}[/tab]`, localized `/{lang}/reports/{slug}[/tab]` — and is
  // the exact value the active-tab highlight compares against `pathName`. Using
  // it verbatim means no string surgery and no hardcoded `/reports/` base, so
  // localized tabs stay inside the localized tree instead of bouncing to EN.
  const handleButtonClick = (href: string, idx: number) => {
    handleScrollIntoView(idx);
    // OLD (preserved per memory rule "never delete old code") — rebuilt the URL
    // from a HARDCODED `/reports/${slug}` base, which stripped the language
    // prefix on /{lang}/reports/{slug} and routed every localized tab click
    // back to the English page:
    //   const currentSlugPathName = `/reports/${context?.slug}`;
    //   const newPath = `${currentSlugPathName}/${buttonText}`;
    //   router.replace(newPath, undefined);
    router.replace(href, undefined);
  };

  return (
    <>
      <section
        className="internal-nav-links block mb-0 pb-4 sticky top-[76px] z-50" //top-[100px] xl:
      >
        <div className="nav-links-group sec-nav-gradient px-[36px] tab-sm:px-4">
          <div
            className="flex justify-between gap-4 md:gap-2 overflow-x-auto flex-nowrap! scrollbar-hide truncate" //mob-md:flex-col
          >
            {seclinks?.map((link, idx) => {
              // const tab = link.href.split()
              // const isActiveTab2 = link.tab === context?.activeTab;
              const isActiveTab = link.href === pathName;
              const ref = linkRefs.current[idx];
              // Request-Sample move (2026-05-12): the Request Sample tab was
              // promoted into <AdditionalLinks/> (the purple-btn strip above)
              // to mirror PCR's product detail UI. We keep the entry in
              // `tabsData` so the route-validity guard in MCRReportsContainerPage
              // (`if (!tabsData.some(t => t.href === pathName))`) still allows
              // /reports/{slug}/request-sample to render — but we suppress its
              // rendering in this strip via `!isReportSample` below.
              // OLD (preserved per memory rule "never delete old code") —
              // matched the English LABEL, so on the localized tree the
              // translated label (e.g. "Solicitar muestra") slipped past the
              // check and the Request Sample tab reappeared in the strip
              // (bug 2026-06-02). Match the language-independent `tab` field
              // instead so suppression holds in every language:
              //   const isReportSample = link.label === "Request Sample";
              const isReportSample = link.tab === "request-sample";
              return (
                link.isActive &&
                !isReportSample && (
                  <Btn
                    key={link.index}
                    ref={ref}
                    // href={`${true?"":link.href}`}
                    pressScale={0.98}
                    className={`max-md:py-1 lg:flex-1 flex justify-center gradient-border ${
                      isActiveTab
                        ? "gradient-border-active text-purple-2"
                        : "text-black-1"
                    }`}
                    onClick={() => handleButtonClick(link.href, idx)}
                  >
                    {/*
                      OLD (preserved per memory rule "never delete old code"):
                      the Request Sample tab used to render with the highlighted
                      pill (`btn-highlight`) right here. Now unreachable because
                      `isReportSample` filters this branch out above, but kept
                      as a one-block revert anchor if the move is rolled back.

                      {isReportSample ? (
                        <span className="self-center py-2 px-3 md:px-4 btn-highlight ">
                          {link.label}
                        </span>
                      ) : (
                        <span className="md:py-4 py-2 ">{link.label}</span>
                      )}
                    */}
                    <span className="md:py-4 py-2 ">{link.label}</span>
                  </Btn>
                )
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default NavLinks;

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
//   // Observe section visibility
//   useEffect(() => {
//     const observers: IntersectionObserver[] = [];

//     seclinks.forEach((link) => {
//       const section = document.getElementById(link.href);
//       if (!section) return;

//       const height = section.getBoundingClientRect().height;

//       // Dynamic threshold logic
//       let threshold = 0.6;
//       if (height > 768) {
//         threshold = 0.4;
//       }
//       if (height > 1200) {
//         threshold = 0.1;
//       }

//       const observer = new IntersectionObserver(
//         (entries) => {
//           entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//               setActiveSec(entry.target.id);
//             }
//           });
//         },
//         {
//           threshold,
//         }
//       );

//       observer.observe(section);
//       observers.push(observer);
//     });

//     return () => {
//       observers.forEach((observer) => observer.disconnect());
//     };
//   }, [seclinks]);
