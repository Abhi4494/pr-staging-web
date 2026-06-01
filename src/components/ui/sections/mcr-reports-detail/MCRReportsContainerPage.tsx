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
import { CommonPricingPlan, API_ProductFaqs } from "@/interfaces";
import ReportFAQ from "../../common/ReportFAQ";
// Shared dynamic FAQ accordion (built for /resource-center/[slug], made
// route-portable via heading props). Reused here for /reports/[slug] — same
// accordion body, but no banner bg + left-aligned heading sized to this
// page's section-heading convention (stn-h3 / purple-1).
import ProductFaqs from "../price-trend-products/ProductFaqs";
import KeyInsightsReports from "./KeyInsightsReports";
import {
  ImageSkeleton,
  ParaSkeleton,
  SkeletonContainer,
} from "../../common/loader/LoaderV8";
// Author Module (2026-04-25): direct WrittenByStrip / AuthorCard usage
// replaced by the WrittenBySection / AuthorsSection wrappers below. Imports
// kept commented (not deleted) per memory rule "never delete old code" so
// reverting to the hardcoded version is a one-line uncomment.
// import WrittenByStrip from "../../common/WrittenByStrip";
// import AuthorCard from "../../common/AuthorCard";
// Author Module wiring (2026-04-25): wrappers that take the raw authors
// array from `fetchMCRReportAuthors` and render the right shape:
//   - WrittenBySection: 1 author = avatar+name pill, N authors = no avatar,
//     names joined with commas + "and" before the last.
//   - AuthorsSection:   1 author = full-width AuthorCard, N authors = grid.
// Both render `null` when authors is null/empty → no fake "Corey Morris"
// shows up if the API fails or returns no authors.
import WrittenBySection from "../../common/WrittenBySection";
import AuthorsSection from "../../common/AuthorsSection";
import type { Author } from "@/lib/author/api";
// In-banner CTA mobile-only twin (2026-05-27): the desktop instance
// lives inside `bannerData.rightSection` (built in layout.tsx) and is
// `hidden lg:flex` along with the book image. Below 1024px that whole
// right column disappears, so we mount a second BannerCta here with
// `lg:hidden` to keep the CTA visible inside the banner on mobile/
// tablet. Same href, label, and Factory icon as the desktop version,
// so the user gets one consistent CTA regardless of viewport.
import BannerCta from "../../common/BannerCta";
import { Factory } from "lucide-react";
// "Latest Developments" card (2026-06-01): the same right-column news card
// shipped on /resource-center/[slug], ported here per user ask. Now LIVE —
// the layout SSR-fetches the first page (owner_type="mrr-report", limit 4) and
// threads it in as `latestNews`, so the card renders its rows at first paint
// (no fetch-on-mount → no CLS) directly ABOVE the pricing card. Empty/error →
// the card self-hides. See LatestDevelopmentsRD.tsx for the CWV contract.
import LatestDevelopmentsRD from "../../common/LatestDevelopmentsRD";
import type { LatestDevelopmentItem } from "../../common/LatestDevelopmentsView";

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
  // Author Module (2026-04-25): real authors from `fetchMCRReportAuthors`,
  // threaded down by the parent server layout. Nullable so failure paths
  // (handler returned null, empty array, prop missing) all flow into
  // wrappers that render nothing — avoids the legacy "Corey Morris" stub.
  authors?: Author[] | null;
  // MCR FAQ rows from report-details `report_faqs`, defaulted to [] at the
  // layout boundary. Optional + nullable so older callers / failure paths
  // still compile and the accordion just self-hides.
  reportFaqs?: API_ProductFaqs[] | null;
  // "Last Updated <date>" banner line (user spec 2026-05-18). The API's
  // pre-formatted `ModifiedDate` string, threaded down by the layout and
  // forwarded verbatim to <WrittenBySection />. Optional + nullable so
  // older callers / failure paths compile and the line just self-hides.
  lastUpdated?: string | null;
  // "Latest Developments" first-page items (SSR, limit 4), threaded from the
  // layout. Passed straight into <LatestDevelopmentsRD items={...}/> below;
  // [] / undefined → the card's empty-state gate hides it (no shell, no CLS).
  latestNews?: LatestDevelopmentItem[];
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
  // Author Module (2026-04-25): consumed by <WrittenBySection /> in the
  // banner and <AuthorsSection /> below the report summary.
  authors,
  // MCR FAQ rows — rendered just below the author card (see render site).
  reportFaqs,
  // "Last Updated <date>" — forwarded to <WrittenBySection /> in banner.
  lastUpdated,
  // "Latest Developments" SSR first-page items — handed to the sidebar card.
  latestNews,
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
        {/*
          Author Module (2026-04-25): replaced hardcoded
          <WrittenByStrip name="Corey Morris" /> with the real authors array
          via WrittenBySection. The wrapper:
            - 1 author  → renders <WrittenByStrip image name /> (same UX as before)
            - 2+ authors → renders the dark pill with no avatar and names
                           joined "A, B and C" (per user spec 2026-04-25)
            - 0 / null  → renders nothing (banner stays clean)
          className positions the pill exactly where the hardcoded version sat.
        */}
        {/* OLD (preserved per memory rule "never delete old code"):
        <WrittenByStrip className="max-[1481px]:pt-10" name="Corey Morris" />
        */}
        {/* `lastUpdated` (2026-05-18): API ModifiedDate, rendered as the
            "Last Updated <date>" line stacked above the byline. The
            `max-[1481px]:pt-10` positioning class now wraps the whole
            date+byline block (see WrittenBySection column wrapper). */}
        <WrittenBySection
          className="max-[1481px]:pt-10"
          authors={authors}
          lastUpdated={lastUpdated}
        />
        {/* Mobile-only CTA twin — desktop instance is in
            bannerData.rightSection (with the book image), which is
            `hidden lg:flex`. `lg:hidden` here flips that, so exactly
            one CTA renders per viewport. `max-w-sm` keeps it from
            spanning the full banner width on tablet. */}
        <BannerCta
          className="lg:hidden w-full max-w-sm mt-4"
          href={`/reports/${slug}/request-sample`}
          label="Explore Plant Setup Costs"
          icon={<Factory size={18} strokeWidth={2.25} />}
        />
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
                {/* "Latest Developments" card (2026-06-01) — sits ABOVE the
                    pricing card in the sidebar (user spec). SSR first-page
                    items render synchronously at first paint, so it never
                    shifts the (sticky) pricing card below it. `mb-6` matches
                    the sidebar's vertical rhythm.
                    Gate the WHOLE wrapper (not just the card) on data: when
                    there's no news (empty/error/endpoint-not-live), the card
                    returns null — but the `mb-6` wrapper would otherwise stay
                    in the DOM and its 24px margin would push the pricing card
                    down (orphan-margin gap). Gating here removes the div AND
                    its margin, so "no component" truly means "no space". */}
                {latestNews && latestNews.length > 0 && (
                  <div className="mb-6">
                    <LatestDevelopmentsRD
                      ownerType="mrr-report"
                      items={latestNews}
                      productId={id}
                      productName={reportName}
                    />
                  </div>
                )}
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

                {/*
                  Author Module (2026-04-25): replaced hardcoded
                  <AuthorCard name="Corey Morris" .../> with the real authors
                  array via AuthorsSection. Wrapper handles 1, 2, 3+ authors
                  and renders nothing when authors is null/empty (so the
                  outer `xl:py-[25px]` spacer also disappears, avoiding an
                  orphan empty div).
                  Position preserved per user spec 2026-04-25 — same slot,
                  same vertical rhythm.
                */}
                {/* OLD (preserved per memory rule "never delete old code"):
                <div className="xl:py-[25px]">
                  <AuthorCard
                    name="Corey Morris"
                    designation="Partner · Market Analyst"
                    bio="Corey is the owner and President/CEO of Voltage. He has spent nearly 20 years working in strategic and leadership roles, driving innovation and excellence across multiple industries."
                    isVerified={true}
                    image=""
                    profileUrl="w"
                    linkedinUrl="l"
                  />
                </div>
                */}
                {authors && authors.length > 0 && (
                    <AuthorsSection className="stn-pad-x" authors={authors} />
                )}

                {/*
                  Shared FAQ accordion — sits directly below the author card
                  and above the "Need More Help" section (user spec).
                  Data: report-details `report_faqs` (empty until backend
                  fills it → component renders null, no shell/CLS).
                  Heading differs from the price-trend route per the SS:
                    - no band background (headingBgClassName="")
                    - left-aligned (headingAlign="left")
                    - sized to this page's section-heading convention
                      (stn-h3 / font-normal! / text-purple-1 — same as the
                      legacy ReportFAQ <h2>→<h3> rewrite above)
                    - headingBandClassName carries stn-pad-x so the heading
                      lines up with the stn-pad-x accordion cards (there's
                      no full-bleed band here to anchor it).
                */}
                <ProductFaqs
                  faqs={reportFaqs}
                  headingAs="h3"
                  sectionBandClassName="mb-[42px] -mt-2"
                  headingBgClassName=""
                  headingAlign="left"
                  headingTextClassName="stn-h3 font-normal! text-purple-1 main-lora"
                  headingBandClassName="stn-pad-x pb-0"
                />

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
