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
// 2026-08-25 — in-banner request-sample popup. Wrapping <Banner/> publishes the
// opener on context, which BOTH BannerCta instances on this page pick up: the
// DESKTOP one (built as JSX inside `bannerData.rightSection` by the server
// layout — reports/[slug]/layout.tsx — and rendered by <Banner/> here, i.e.
// inside this provider) and the MOBILE twin below. Every other request-sample
// link on the page (nav tabs, AdditionalLinks) is untouched and still navigates.
import { BannerSamplePopupProvider } from "../../common/BannerSamplePopup";
import { Factory } from "lucide-react";
// "Latest Developments" card (2026-06-01): the same right-column news card
// shipped on /resource-center/[slug], ported here per user ask. Now LIVE —
// the layout SSR-fetches the first page (owner_type="mrr-report", limit 4) and
// threads it in as `latestNews`, so the card renders its rows at first paint
// (no fetch-on-mount → no CLS) directly ABOVE the pricing card. Empty/error →
// the card self-hides. See LatestDevelopmentsRD.tsx for the CWV contract.
import LatestDevelopmentsRD from "../../common/LatestDevelopmentsRD";
import type { LatestDevelopmentItem } from "../../common/LatestDevelopmentsView";
// Static-words plumbing (2026-05-26): the resolved (api + EN-fallback merged)
// translation map gets passed into this container as an OPTIONAL prop and
// re-exposed via the existing ReportDetails context for any descendant that
// wants to swap a hardcoded English string for `staticWords?.<key>`.
//
// Optional by design: the EN tree (/reports/[slug]) passes no staticWords →
// context value is undefined → descendants keep using their hardcoded
// strings unchanged. Only the localized tree (/reports/[lang]/[slug]) passes
// a value, so we get translation in the new tree without touching the old.
//
// `StaticWords` is `Readonly<Record<MCRStaticKey, string>>` so consumers get
// autocomplete on every key and TS catches typos at the call site.
import type { StaticWords } from "@/lib/mcr/lang";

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
  // Static-words map (2026-05-26): resolved (api + EN-fallback merged) on the
  // server, threaded down by the LOCALIZED layout only. EN layout omits it
  // entirely, so the prop defaults to undefined and the context value is
  // undefined too — descendants gate on `staticWords?.<key>` and fall back to
  // their existing hardcoded English string when absent.
  staticWords?: StaticWords;
  // Lang-aware href for the MOBILE Request-Sample CTA twin (rendered below).
  // The localized layout passes `/{lang}/reports/{slug}/request-sample`; the EN
  // layout omits it, so it defaults to the un-prefixed
  // `/reports/{slug}/request-sample` (EN behavior unchanged). Keeps the mobile
  // CTA inside the localized tree instead of bouncing users back to EN.
  requestSampleHref?: string;
  // Tree discriminator (2026-06-02): ONE explicit flag telling this shared
  // container — and, via the ReportDetails context below, EVERY descendant —
  // which tree it renders under:
  //   true  → the un-prefixed English report  (/reports/[slug])           [DEFAULT]
  //   false → a localized report              (/{lang}/reports/[slug])
  // Replaces the previous implicit "infer localized-ness from !!staticWords"
  // heuristic with one readable knob. Per user 2026-06-02: NOT a separate
  // component tree (that doubles maintenance) — a single boolean both trees
  // share. EN layout omits it → defaults true → behavior byte-identical to
  // before; the localized layout passes isEN={false}. Any descendant that needs
  // to branch on locale reads `useContext(ReportDetails)?.isEN` instead of
  // re-deriving it from staticWords / pathname.
  isEN?: boolean;
  // reportSummary: TrustedHTML;
  // similarReports?: Record<string, string>[];
  // tocContent: TrustedHTML;
  // reportSummaryfaqs: TrustedHTML;
  // reportSummarytableData: TrustedHTML;
};

// 2026-12-17: exported so the v6 container (components/mcr6/Mcr6Container) can provide the SAME context to the shared child routes.
export type MCRReportContext = {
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
  // Static-words map exposed via context so any descendant client component
  // can read translated UI strings without prop-drilling. Undefined when the
  // container is rendered under the un-prefixed EN tree (no localized layout
  // → no value passed in).
  staticWords?: StaticWords;
  // Tree discriminator exposed to EVERY descendant (2026-06-02): true under the
  // EN tree (/reports/[slug]), false under the localized tree
  // (/{lang}/reports/[slug]). Lets any client descendant branch on locale
  // without prop-drilling or re-inferring from staticWords/pathname. Defaults
  // true when the container renders outside a localized layout (EN passes
  // nothing → container default → context true).
  isEN?: boolean;
  // Lang-aware Request-Sample href (2026-06-02): surfaced on the context so
  // descendants that build their OWN forward-nav to /request-sample (e.g.
  // AdditionalLinks) can use the lang-prefixed URL instead of a hardcoded
  // `/reports/{slug}/request-sample` base. Undefined on the EN tree → those
  // descendants fall back to the un-prefixed path (EN unchanged).
  requestSampleHref?: string;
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
  // Resolved static-words map — present only when rendered under the
  // localized tree (see prop docstring above).
  staticWords,
  // Lang-aware mobile Request-Sample CTA href; defaults to the EN shape below.
  requestSampleHref,
  // Tree discriminator — defaults to true (EN tree). The localized layout
  // passes isEN={false}; everyone else (EN, press-release, etc.) omits it.
  isEN = true,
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
          // Static-words map (2026-05-26): undefined under the EN tree.
          // Descendants that have been migrated to translation read
          // `useContext(ReportDetails)?.staticWords?.<key>` and fall back
          // to their hardcoded English string with `||` (catches empty
          // strings too — empty translation = render English, not blank).
          staticWords,
          // Tree discriminator (2026-06-02) — surfaced on the context so EVERY
          // descendant client component can read `useContext(ReportDetails)?.isEN`
          // and branch on locale (EN vs localized) without prop-drilling or
          // re-inferring from staticWords/pathname. Defaults true (EN) when no
          // localized layout passed a value.
          isEN,
          // Lang-aware Request-Sample href (2026-06-02) — so AdditionalLinks'
          // forward-nav stays in the localized tree. Undefined on EN → EN
          // descendants use their hardcoded `/reports/{slug}/request-sample`.
          requestSampleHref,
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
        {/* 2026-08-25 — banner-CTA popup scope. Only <Banner/> is wrapped, so
            nothing else on the page can accidentally pick up the trigger.
            `apiEndPoint`/`ReportId`/`resourceCategory` mirror the values the
            MCR request-sample PAGE form submits (see
            mcr-reports-detail/RequestSample.tsx: endpoint "requestmrr",
            ReportId = context id, resourceCategory "Manufacturing Report"), so
            the lead lands in the CRM exactly where it did before.
            OLD (preserved per repo rule "never delete old code") — the
            <Banner/> below was rendered directly, with no wrapper. */}
        <BannerSamplePopupProvider
          productName={reportName}
          apiEndPoint="requestmrr"
          ReportId={String(id ?? "")}
          resourceCategory="Manufacturing Report"
          // Freshworks identity copied VERBATIM from this page's own
          // request-sample form (mcr-reports-detail/RequestSample.tsx →
          // additionalData), so a banner-popup lead is indistinguishable from
          // one raised on /reports/[slug]/request-sample.
          formId="mcr-report-request-sample-form"
          queryType="Request Sample - Manufacturing Report"
        >
        <Banner
          {...bannerData}
          // leftExtra: the author byline ("Last Updated <date>" + "Written By")
          // rendered in the banner's LEFT column, directly under the breadcrumbs.
          // Renders null when authors is empty. staticWords labels are undefined
          // on the EN tree → WrittenBySection falls back to English.
          leftExtra={
            <WrittenBySection
              className=""
              authors={authors}
              lastUpdated={lastUpdated}
              lastUpdatedLabel={staticWords?.last_updated}
              writtenByLabel={staticWords?.written_by}
            />
          }
        >
          {/* Mobile-only CTA twin (lg:hidden): the desktop instance lives in
              bannerData.rightSection with the book image (hidden lg:flex), so
              this keeps one CTA visible in the banner below 1024px. EN omits
              requestSampleHref/staticWords → un-prefixed URL + English labels. */}
          <BannerCta
            className="lg:hidden w-full max-w-sm mt-4"
            href={requestSampleHref ?? `/reports/${slug}/request-sample`}
            label={
              staticWords?.explore_plant_setup_costs ||
              "Get a Free Plant Cost Sample"
            }
            caption={
              staticWords?.trusted_by_clients || "Trusted by 200+ Clients"
            }
            icon={<Factory size={18} strokeWidth={2.25} />}
            // 2026-09-03 — team request: drop the pulsing amber glow on
            // the MCR banner CTA (matches the PCR-product banner, which
            // already opts out — see BannerCta.tsx `pulse` prop).
            pulse={false}
            // 2026-09-08 — team request: keep the label on one line, matching
            // the PCR-product banner CTA (preseability-report/Banner.tsx),
            // which already opts into `dense` — see BannerCta.tsx `dense` prop.
            dense
            // 2026-09-08 — MCR team request: bump the dense label to 14px
            // (PCR-product keeps the smaller 12px default) — see
            // BannerCta.tsx `denseLabelSizeClass`.
            denseLabelSizeClass="text-sm"
          />
        </Banner>
        </BannerSamplePopupProvider>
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
                      // Localized card + modal labels (2026-06-02); EN →
                      // undefined → English literals downstream.
                      latestDevelopmentsLabel={staticWords?.latest_developments}
                      readMoreLabel={staticWords?.read_more}
                      newsUpdatesLabel={
                        staticWords?.news_regulation_operational_updates
                      }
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
                  <AuthorsSection
                    className="stn-pad-x"
                    authors={authors}
                    staticWords={staticWords}
                  />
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
                  // Localized heading (2026-06-02); EN → default "Frequently
                  // Asked Questions" via the `||` fallback.
                  heading={
                    staticWords?.frequently_asked_questions ||
                    "Frequently Asked Questions"
                  }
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
                    // Static-words: thread localized labels into the shared
                    // NeedMoreHelpSection. EN tree passes undefined →
                    // the component falls back to "Need more help?" /
                    // "Still Need Help ?" (its built-in defaults). Other
                    // consumers of NeedMoreHelpSection (press-release etc.)
                    // are unchanged — they pass nothing for these props.
                    needMoreHelpLabel={staticWords?.need_more_help}
                    stillNeedHelpLabel={staticWords?.still_need_help}
                    // Five list-item translations (2026-06-02): localized tree
                    // threads the API `static_words` values; EN passes undefined
                    // → NeedMoreHelpSection renders its English literals via `||`.
                    plantLevelEconomicsLabel={
                      staticWords?.plant_level_economics
                    }
                    excelCostModelsLabel={staticWords?.excel_cost_models}
                    expertAnalystsLabel={
                      staticWords?.expert_procurement_resource_analysts
                    }
                    strengthenPositionLabel={
                      staticWords?.strengthen_competitive_position
                    }
                    furtherAssistanceLabel={
                      staticWords?.further_assistance_requirements
                    }
                    // Localized tree (isEN === false) → stack the footer-2
                    // heading above the columns so the wider translated heading
                    // doesn't clip the APAC column. EN (isEN === true) → false →
                    // side-by-side layout unchanged.
                    // OLD (preserved per memory rule — inferred localized-ness
                    // from the presence of staticWords; superseded 2026-06-02 by
                    // the explicit isEN discriminator so the intent reads plainly
                    // and doesn't break if a future EN variant ever gets words):
                    //   stackFooter2Heading={!!staticWords}
                    stackFooter2Heading={!isEN}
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
        {/* Localized "How to Order Your Report?" — pass the resolved static-
            words map so OrderReport's heading + 6 step titles + step
            descriptions translate. EN tree: staticWords undefined → OrderReport
            renders its English literals (unchanged). */}
        <OrderReport
          ref={howToOrderReportRef as React.Ref<HTMLDivElement>}
          staticWords={staticWords}
        />
      </ReportDetails.Provider>
    </>
  );
}

export default MCRReportsContainer;
