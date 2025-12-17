"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { ReactNode } from "react";
import PCRPricingCard from "../preseability-report/PCRPricingCard";
import { PCRPricingPlan } from "@/interfaces";

type tab = {
  id: number;
  label: string;
  classNames: string;
  href: string;
};

type Props = {
  tabs: tab[];
  children: ReactNode;
  className?: string;
  onTabChange?: (value: unknown) => void;
  // handleTabClick?: (buttonText: string) => void;
  report?: Record<string, unknown>;
  slug?: string;
  pricingDetails?: PCRPricingPlan[];
};

export const ActiveTabContext = React.createContext<{
  // activeTab: number;
  report?: Record<string, unknown>;
  slug?: string;
}>({
  // activeTab: 0,
});

function ReportOverview({
  children,
  tabs,
  onTabChange,
  report,
  slug,
  pricingDetails,
}: Props) {
  // const [activeTab, setActiveTab] = useState(1);

  const navGradient = {
    background: "linear-gradient(90deg, #1E0047 0%, #5837D1 100%)",
  };

  const pathName = usePathname();
  // const activeTabPath = pathName.split("/").splice(-1)[0];
  const router = useRouter(); // Get the router object

  const handleTabClick = (buttonText: string) => {
    // Get the current URL path
    // const currentPath = pathName.split("/").slice(0,3).join("/"); // E.g., "/abc"
    const currentSlugPathName = `/cost-analysis/${slug}`;

    // Construct the new URL by appending the button text
    const newPath = `${currentSlugPathName}/${buttonText}`;

    // Use router.push or router.replace with shallow routing to update the URL
    router.replace(newPath, undefined);
  };

  function handleClick(id: number) {
    // setActiveTab(id);
    handleTabClick(tabs.find((tab) => tab.id === id)?.href ?? "");
    if (onTabChange) {
      onTabChange(id === 1 ? true : false);
    }
  }

  return (
    <>
      <ActiveTabContext.Provider value={{ report, slug }}>
        <div className="grid grid-cols-12 gap-6 stn-pad-x">
          <div className="col-span-12 lg:col-span-8 xl:col-span-9 flex flex-col">
            <nav
              className="text-white flex rounded-t-xl overflow-hidden"
              style={navGradient}
            >
              {tabs.map(({ id, label, classNames, href }) => {
                const activeTab =
                  pathName ===
                  `/cost-analysis/${slug}${href ? `/${href}` : ""}`;
                return (
                  <button
                    key={label}
                    onClick={() => handleClick(id)}
                    className={`capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${
                      activeTab ? "bg-purple-1 font-medium" : ""
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>
            {children}
          </div>
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0">
            <PCRPricingCard
                reportId={report?.id as string}
                className="top-0!"
                pricingDetails={pricingDetails}
                displayPayementMethods={true}
              />
          </div>
        </div>
      </ActiveTabContext.Provider>
    </>
  );
}

export default ReportOverview;
