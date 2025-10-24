"use client";
import { handleRefScrollIntoView } from "@/utils/helpers";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
import { useAboutUsProps } from "./AboutUsContainer";

// interface Props {

// }

const StickyLinks = () => {
  // const pathname = usePathname();
  const { tabs, activeTab, navContainerRef, handleScrollIntoView } =
    useAboutUsProps();

  return (
    <section
      ref={navContainerRef}
      className="sticky top-0 z-50 bg-white border-b border-gray-1 mb-0 shadow-sm"
    >
      <ul
        className="flex justify-between gap-6 md:gap-2 mx-auto px-2 md:px-8
        overflow-x-auto whitespace-nowrap max-w-full
        md:justify-between md:overflow-x-visible md:whitespace-normal
        scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
      >
        {tabs.map((tab) => {
          // const isActive = pathname === tab.href;
          const isActive = activeTab?.id === tab.id;
          return (
            <li ref={tab.ref} key={tab.label} className="flex-1">
              <button
                onClick={() => {
                  handleScrollIntoView(tab);
                  handleRefScrollIntoView(tab.ref, "start", "smooth", "center");
                }}
                // href={tab.href}
                className={`
                  md:min-w-[120px] flex items-center justify-center h-16 w-full text-base  font-normal transition
                  ${
                    isActive
                      ? "text-purple-2 border-b-2 border-purple-1"
                      : "text-black border-b-2 border-transparent hover:text-purple-2" //hover:border-b-2 hover:border-purple-1
                  }
                `}
                // style={{ minWidth: 120 }}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default StickyLinks;

// const NAV = [
//   { label: "About Us", href: "#about-us-sec" },
//   { label: "Our Commitment", href: "#commitment-sec" },
//   { label: "Services We Offer", href: "#services-we-offer-sec" },
//   { label: "Contact Us", href: "#need-solutions-sec" },
//   { label: "Work With Us", href: "#work-with-us-sec" },
//   { label: "Why Choose Us", href: "#why-choose-sec" },
// ];
