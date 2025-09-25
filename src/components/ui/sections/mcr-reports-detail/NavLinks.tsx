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

  const handleButtonClick = (buttonText: string) => {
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
      <section className="internal-nav-links block mb-0 pb-4 lg:sticky top-[100px] xl:top-[76px] z-50 ">
        <div className="nav-links-group sec-nav-gradient px-[36px] tab-sm:px-4">
          <div className="flex mob-md:flex-col tab-lg:justify-between md:gap-2">
            {seclinks?.map((link) => {
              // const tab = link.href.split()
              // const isActiveTab2 = link.tab === context?.activeTab;
              const isActiveTab = link.href === pathName;
              return (
                link.isActive && (
                  <button
                    key={link.index}
                    // href={`${true?"":link.href}`}
                    className={`lg:flex-1 flex justify-center gradient-border ${
                      isActiveTab
                        ? "gradient-border-active text-purple-2"
                        : "text-black-1"
                    }`}
                    onClick={() => handleButtonClick(link.tab)}
                  >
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
//           // console.log(link, threshold);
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
