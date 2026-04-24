"use client";
import { Children, SetState } from "@/types";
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
import RenderPopUp from "../../common/popups";
import { CommonPricingPlan } from "@/interfaces";
import ReportFAQ from "../../common/ReportFAQ";
import KeyInsightsReports from "./KeyInsightsReports";
import {
  ImageSkeleton,
  ParaSkeleton,
  SkeletonContainer,
} from "../../common/loader/LoaderV8";
// import WrittenByStrip from "../../common/WrittenByStrip";
// import AuthorCard from "../../common/AuthorCard";

type SimilarReports = Record<string, string>[];

type Props = {
  id: string;
  reportName: string;
  report?: string;
  children?: Children;
  bannerData: Record<string, unknown>;
  tabsData: SectionLink[];
  pricingData?: CommonPricingPlan[];
  slug: string;
  // reportSummary: TrustedHTML;
  // similarReports?: Record<string, string>[];
  // tocContent: TrustedHTML;
  // reportSummaryfaqs: TrustedHTML;
  // reportSummarytableData: TrustedHTML;
};

type MCRReportContext = {
  id: string;
  reportName: string;
  // tocContent?: TrustedHTML;
  similarReports?: Record<string, string>[] | null;
  setSimilarReports?: SetState<Record<string, string>[] | null>;
  activeTab?: string | null;
  setActiveTab?: React.Dispatch<React.SetStateAction<string | null>>;
  slug: string;
  tabsData: SectionLink[];
  handleHowToOrderReport?: () => void;
  reportSummary: TrustedHTML | null;
  setReportSummary: SetState<TrustedHTML | null>;
  reportToc: TrustedHTML | null;
  setReportToc: SetState<TrustedHTML | null>;
  reportSummaryfaqs: TrustedHTML | null;
  setReportSummaryfaqs: SetState<TrustedHTML | null>;
  reportSummarytableData: TrustedHTML | null;
  setReportSummarytableData: SetState<TrustedHTML | null>;
  handlePopUp: (popUpName: string) => void;
  similarReportsloading?: boolean;
  setSimilarReportsLoading?: SetState<boolean>;
};

export const ReportDetails = React.createContext<MCRReportContext | null>(null);

function MCRReportsContainer({
  id,
  reportName,
  bannerData,
  tabsData,
  children,
  pricingData,
  slug,
}: // reportSummary,
// similarReports,
// tocContent,
// reportSummaryfaqs,
// reportSummarytableData,
Props) {
  // const [activeTab, setActiveTab] = React.useState<string | null>(null);

  const pathName = usePathname();
  const activeTabPath = pathName.split("/").splice(-1)[0];
  const bgColor =
    activeTabPath === "toc" || activeTabPath === "request-sample"
      ? "bg-gray-1 pb-4"
      : "";
  const isReportSummaryTabActive = activeTabPath === slug;

  const isValidPricingData = pricingData && pricingData.length > 0;
  // const isValidTocData = !!tocContent;
  const [reportSummary, setReportSummary] = React.useState<TrustedHTML | null>(
    null,
  );
  const [reportSummaryfaqs, setReportSummaryfaqs] =
    React.useState<TrustedHTML | null>(null);
  const [reportSummarytableData, setReportSummarytableData] =
    React.useState<TrustedHTML | null>(null);
  const [similarReports, setSimilarReports] =
    React.useState<SimilarReports | null>(null);
  const [reportToc, setReportToc] = React.useState<TrustedHTML | null>(null);
  const pricingSectionRef = React.useRef<HTMLElement | null>(null);
  const howToOrderReportRef = React.useRef<HTMLElement | null>(null);
  const [popUpName, setPopUpName] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [similarReportsloading, setSimilarReportsLoading] =
    React.useState(false);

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

  // if (activeTabPath.toLowerCase() === "toc" && !isValidTocData) {
  //   return (
  //     <>
  //       <ErrorSec />
  //     </>
  //   );
  // }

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
          setReportSummary,
          similarReportsloading,
          setSimilarReportsLoading,
          similarReports,
          setSimilarReports,
          reportToc,
          setReportToc,
          slug,
          // tocContent,
          tabsData,
          handleHowToOrderReport,
          reportSummaryfaqs,
          setReportSummaryfaqs,
          reportSummarytableData,
          setReportSummarytableData,
          handlePopUp: handlePopUpOpen,
        }}
      >
        {popUpName && (
          <RenderPopUp
            popUpName={popUpName}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            apiEndPoint="requestmrr"
            reportId={id}
            resourceName={reportName}
            resourceCategory="Manufacturing Report"
          />
        )}
        <Banner {...bannerData}>
          {/* <WrittenByStrip className="max-[1481px]:pt-10" name="Corey Morris" /> */}
        </Banner>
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
                    {isReportSummaryTabActive && (
                      <>
                        {!similarReportsloading ? (
                          similarReports && <SimilarReportSList />
                        ) : (
                          <>
                            <SkeletonContainer
                              paraClassName="space-y-2"
                              className="p-2 rounded-lg flex gap-2"
                              bg={"bg-gray-2"}
                              line={2}
                            >
                              <ImageSkeleton h="full" className="mb-0!" />
                              <div className="w-full h-full">
                                <ParaSkeleton className="w-1/2" />
                                <ParaSkeleton />
                                <ParaSkeleton />
                              </div>
                            </SkeletonContainer>
                          </>
                        )}
                      </>
                    )}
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

                {/* <div className="xl:py-[25px]">
                  <AuthorCard
                    name="Corey Morris"
                    designation="Partner · Market Analyst"
                    bio="Corey is the owner and President/CEO of Voltage. He has spent nearly 20 years working in strategic and leadership roles, driving innovation and excellence across multiple industries."
                    isVerified={true}
                    image=""
                    profileUrl="w"
                    linkedinUrl="l"
                  />
                </div> */}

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
