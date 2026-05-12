"use client";

import React from "react";
// import { ReportSummary } from "./MCRReportsContainerPage";
import { usePathname, useRouter } from "next/navigation";
import { ReportDetails } from "./MCRReportsContainerPage";
// import { useRouter } from "next/router";

export type SectionLink = {
  index: number;
  href: string;
  label: string;
  isActive?: boolean;
  tab: string;
};

function NavLinks({ seclinks }: { seclinks: SectionLink[] }) {
  const context = React.useContext(ReportDetails);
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

  const handleButtonClick = (buttonText: string, idx: number) => {
    handleScrollIntoView(idx);
    // Get the current URL path
    // const currentPath = pathName.split("/").slice(0,3).join("/"); // E.g., "/abc"
    const currentSlugPathName = `/reports/${context?.slug}`;

    // Construct the new URL by appending the button text
    const newPath = `${currentSlugPathName}/${buttonText}`;

    // Use router.push or router.replace with shallow routing to update the URL
    router.replace(newPath, undefined);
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
              const isReportSample = link.label === "Request Sample";
              return (
                link.isActive &&
                !isReportSample && (
                  <button
                    key={link.index}
                    ref={ref}
                    // href={`${true?"":link.href}`}
                    className={`max-md:py-1 lg:flex-1 flex justify-center gradient-border ${
                      isActiveTab
                        ? "gradient-border-active text-purple-2"
                        : "text-black-1"
                    }`}
                    onClick={() => handleButtonClick(link.tab, idx)}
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
                  </button>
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
