"use client";
import { Children } from "@/types";
import Banner from "../../common/CustomBanner";
import AdditionalLinks from "./AdditionalLinks";
import NavLinks, { SectionLink } from "./NavLinks";
import OrderReport from "../preseability-report/OrderReport";
import MCRReportPricingDetails from "./MCRReportPricingDetails";
import React from "react";
import MCRPricingCard from "./MCRPricingCard";
import { usePathname } from "next/navigation";
import SimilarReportSList from "./SimilarReportsList";
import NeedMoreHelpSection from "../../common/defaults/NeedMoreHelp";

type Props = {
  report?: string;
  children?: Children;
  bannerData: Record<string, unknown>;
  tabsData: SectionLink[];
  reportSummary: TrustedHTML;
  pricingData?: Record<string, unknown>[];
  similarReports?: Record<string, string>[];
  slug: string;
  tocContent: TrustedHTML;
};

type MCRReportContext = {
  reportSummary?: TrustedHTML;
  tocContent?: TrustedHTML;
  similarReports?: Record<string, string>[];
  activeTab?: string | null;
  setActiveTab?: React.Dispatch<React.SetStateAction<string | null>>;
  slug: string;
  // pricingCards?: Record<string, unknown>[];
};

export const ReportDetails = React.createContext<MCRReportContext | null>(null);

function MCRReportsContainer({
  bannerData,
  tabsData,
  children,
  reportSummary,
  pricingData,
  similarReports,
  slug,
  tocContent,
}: Props) {
  // const [activeTab, setActiveTab] = React.useState<string | null>(null);

  const pathName = usePathname();
  const activeTabPath = pathName.split("/").splice(-1)[0];
  const bgColor =
    activeTabPath === "toc" || activeTabPath === "request-sample"
      ? "bg-gray-1 pb-4"
      : "";
  const isReportSummaryTabActive = activeTabPath === slug;

  return (
    <>
      <ReportDetails.Provider
        value={{ reportSummary, similarReports, slug, tocContent }}
      >
        <Banner {...bannerData} />
        <AdditionalLinks />
        <NavLinks seclinks={tabsData} />
        {/* <div>{children}</div> */}
        {activeTabPath !== "pricing-details" ? (
          <>
            <section className={`${bgColor} stn-pad-x grid grid-cols-12 gap-6`}>
              <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
                {children}
              </div>
              <div className="w-full col-span-12 lg:col-span-4 xl:col-span-3">
                <MCRPricingCard
                  pricingDetails={
                    pricingData as Record<string, string | number>[]
                  }
                  displayPayementMethods={activeTabPath !== "request-sample"}
                >
                  {isReportSummaryTabActive && <SimilarReportSList />}
                </MCRPricingCard>
              </div>
            </section>
            {activeTabPath === slug && (
              <section>
                <NeedMoreHelpSection
                  displayImage={false}
                  footer1={false}
                  footer2={true}
                />
              </section>
            )}
          </>
        ) : (
          <></>
        )}
        <MCRReportPricingDetails
          pricingDetails={pricingData as Record<string, string | number>[]}
        />
        <OrderReport />
      </ReportDetails.Provider>
    </>
  );
}

export default MCRReportsContainer;
