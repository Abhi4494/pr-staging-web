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
import ErrorSec from "@/components/ui/sections/error-404/ErrorPage";
import KeyInsightsReports from "./KeyInsightsReports";
import ReportFAQ from "../../common/ReportFAQ";
import RenderPopUp from "../../common/popups";
import { CommonPricingPlan } from "@/interfaces";

type Props = {
  id: string;
  reportName: string;
  report?: string;
  children?: Children;
  bannerData: Record<string, unknown>;
  tabsData: SectionLink[];
  reportSummary: TrustedHTML;
  pricingData?: CommonPricingPlan[];
  similarReports?: Record<string, string>[];
  slug: string;
  tocContent: TrustedHTML;
  reportSummaryfaqs: TrustedHTML;
  reportSummarytableData: TrustedHTML;
};

type MCRReportContext = {
  id: string;
  reportName: string;
  reportSummary?: TrustedHTML;
  tocContent?: TrustedHTML;
  similarReports?: Record<string, string>[];
  activeTab?: string | null;
  setActiveTab?: React.Dispatch<React.SetStateAction<string | null>>;
  slug: string;
  tabsData: SectionLink[];
  handleHowToOrderReport?: () => void;
  reportSummaryfaqs: TrustedHTML;
  reportSummarytableData: TrustedHTML;
  handlePopUp: (popUpName: string) => void;
};

export const ReportDetails = React.createContext<MCRReportContext | null>(null);

function MCRReportsContainer({
  id,
  reportName,
  bannerData,
  tabsData,
  children,
  reportSummary,
  pricingData,
  similarReports,
  slug,
  tocContent,
  reportSummaryfaqs,
  reportSummarytableData,
}: Props) {
  // const [activeTab, setActiveTab] = React.useState<string | null>(null);

  const pathName = usePathname();
  const activeTabPath = pathName.split("/").splice(-1)[0];
  const bgColor =
    activeTabPath === "toc" || activeTabPath === "request-sample"
      ? "bg-gray-1 pb-4"
      : "";
  const isReportSummaryTabActive = activeTabPath === slug;

  const isValidPricingData = pricingData && pricingData.length > 0;
  const isValidTocData = !!tocContent;

  const pricingSectionRef = React.useRef<HTMLElement | null>(null);
  const howToOrderReportRef = React.useRef<HTMLElement | null>(null);
  const [popUpName, setPopUpName] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    if (activeTabPath === "pricing-details") {
      // Scroll to the section when the button is clicked
      if (pricingSectionRef.current) {
        pricingSectionRef.current.scrollIntoView({
          behavior: "instant", // Smooth scrolling
          block: "start", // Align to the top of the section
        });
      }
    }
  }, [pathName]);

  function handleHowToOrderReport() {
    if (howToOrderReportRef.current) {
      howToOrderReportRef.current.scrollIntoView({
        behavior: "smooth", // Smooth scrolling
        block: "start", // Align to the top of the section
      });
    }
  }

  if (!tabsData.some((t) => t.href.toLowerCase() === pathName.toLowerCase())) {
    return (
      <>
        <ErrorSec />
      </>
    );
  }

  if (activeTabPath.toLowerCase() === "toc" && !isValidTocData) {
    return (
      <>
        <ErrorSec />
      </>
    );
  }

  if (
    activeTabPath.toLowerCase() === "pricing-details" &&
    !isValidPricingData
  ) {
    return (
      <>
        <ErrorSec />
      </>
    );
  }

  function handlePopUpOpen(popUpName: string) {
    if (popUpName === "") {
      setIsOpen(false);
      return;
    }
    setPopUpName(popUpName);
    setIsOpen(true);
  }

  return (
    <>
      <ReportDetails.Provider
        value={{
          id,
          reportName,
          reportSummary,
          similarReports,
          slug,
          tocContent,
          tabsData,
          handleHowToOrderReport,
          reportSummaryfaqs,
          reportSummarytableData,
          handlePopUp: handlePopUpOpen,
        }}
      >
        {popUpName && (
          <RenderPopUp
            popUpName={popUpName}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        <Banner {...bannerData} />
        <AdditionalLinks />
        <NavLinks seclinks={tabsData} />
        {activeTabPath !== "pricing-details" ? (
          <>
            <section className={`${bgColor} stn-pad-x grid grid-cols-12 gap-6`}>
              <div
                className={`${
                  isValidPricingData
                    ? "col-span-12 lg:col-span-8 xl:col-span-9"
                    : "col-span-full"
                } space-y-8 flex flex-col`}
              >
                {children}
              </div>
              <div className="w-full col-span-12 lg:col-span-4 xl:col-span-3">
                {isValidPricingData && (
                  <MCRPricingCard
                  reportid={id}
                    pricingDetails={
                      // pricingData as Record<string, string | number>[]
                      pricingData
                    }
                    displayPayementMethods={activeTabPath !== "request-sample"}
                  >
                    {isReportSummaryTabActive && <SimilarReportSList />}
                  </MCRPricingCard>
                )}
              </div>
            </section>

            {activeTabPath === slug && (
              <>
                {reportSummarytableData && <KeyInsightsReports />}
                {reportSummaryfaqs && (
                  <ReportFAQ
                    className="py-0!"
                    productName={activeTabPath}
                    faqs={reportSummaryfaqs}
                  />
                )}
                <section>
                  <NeedMoreHelpSection
                    displayImage={false}
                    footer1={false}
                    footer2={true}
                  />
                </section>
              </>
            )}
          </>
        ) : (
          <></>
        )}
        {isValidPricingData && (
          <MCRReportPricingDetails
            ref={pricingSectionRef as React.Ref<HTMLDivElement>}
            // pricingDetails={pricingData as Record<string, string | number>[]}
            reportid={id}
            pricingDetails={pricingData}
          />
        )}
        <OrderReport ref={howToOrderReportRef as React.Ref<HTMLDivElement>} />
      </ReportDetails.Provider>
    </>
  );
}

export default MCRReportsContainer;
