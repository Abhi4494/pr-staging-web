"use client";
import { Children } from "@/types";
import Banner from "../../common/CustomBanner";
import AdditionalLinks from "./AdditionalLinks";
import NavLinks, { SectionLink } from "./NavLinks";
import OrderReport from "../preseability-report/OrderReport";
import MCRReportPricingDetails from "./MCRReportPricingDetails";
import React from "react";
import MCRPricingCard from "./MCRPricingCard";

type Props = {
  report?: string;
  children?: Children;
  bannerData: Record<string, unknown>;
  tabsData: SectionLink[];
  reportSummary: TrustedHTML;
  pricingData?: Record<string, unknown>[];
};

type MCRReportContext = {
  reportSummary?: TrustedHTML;
  similarReports?: unknown[];
  activeTab?: string;
  setActiveTab?: React.Dispatch<React.SetStateAction<string>>;
  // pricingCards?: Record<string, unknown>[];
};

export const ReportSummary = React.createContext<MCRReportContext | null>(null);

function MCRReportsContainer({
  bannerData,
  tabsData,
  children,
  reportSummary,
  pricingData,
}: Props) {
  const [activeTab, setActiveTab] = React.useState("");

  return (
    <>
      <ReportSummary.Provider
        value={{ reportSummary, activeTab, setActiveTab }}
      >
        <Banner {...bannerData} />
        <AdditionalLinks />
        <NavLinks seclinks={tabsData} />
        {/* <div>{children}</div> */}
        {activeTab !== "pricing-details" ? (
          <div className="stn-pad-x grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
              {children}
            </div>
            <div className="ml-auto col-span-12 lg:col-span-4 xl:col-span-3">
              <MCRPricingCard
                pricingDetails={
                  pricingData as Record<string, string | number>[]
                }
              />
            </div>
          </div>
        ) : (
          <></>
        )}
        <MCRReportPricingDetails />
        <OrderReport />
      </ReportSummary.Provider>
    </>
  );
}

export default MCRReportsContainer;
