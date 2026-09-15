// ============================================================================
// PriceTrendCleanPage  —  clean-room, zero-CLS rebuild of resource-center/[slug]
// ----------------------------------------------------------------------------
// PURPOSE (diagnostic): the production /resource-center/[slug] price-trend page
// ships its entire body as ONE `"use client"` tree (PriceTrendDetailContainer
// + React context) whose Swiper carousels, JS sticky-strip IntersectionObserver
// and dangerouslySetInnerHTML tables all re-measure AFTER hydration — the prime
// CLS suspects. This page reproduces the SAME real product data — EVERY section
// the production page renders, nothing dropped — with a UI engineered so CLS
// cannot occur, to isolate which elements actually move.
//
// HARD CONSTRAINTS (max priority, per the task brief):
//   1. CLS = 0 in every case / network / viewport.
//   2. LCP + INP in the "good" band; Lighthouse perf 95+.
//   3. The Enquire CTA card is KEPT verbatim and is always above the fold AND
//      sticky / present on screen, on every breakpoint.
//
// HOW (per-CWV, traceable against CrUX):
//   • CLS — Almost entirely a Server Component. The only client islands are
//     small, fixed-dimension, CLS-safe pieces: PtCarousel (scroll-snap),
//     PtSectionNav (style-only scroll-spy), the reused ContactForm /
//     ProcurementTabs / ProductFaqs / SubscriptionPlans. No Swiper. Sticky CTA
//     = CSS sticky. Mobile CTA = CSS fixed (out of flow). Tables = fixed-height
//     scroll boxes. Images carry reserved boxes.
//   • LCP — above-fold is text (H1 in preloaded Lora) + a gradient CTA card.
//   • INP — no page-level scroll handlers; islands do minimal work.
//
// The DATA-DRIVEN sections live in ./Sections (server). The interactive bits
// are ./PtCarousel + ./PtSectionNav (client islands).
// ============================================================================

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import { wrapTagWithContainer } from "@/utils/helpers";
// `ClientLogos` / `TestimonialApiData` type imports removed 2026-05-25 (Fix 3
// redo) — the resolved data is now consumed inside the Suspense wrappers in
// Sections.tsx, not here. The two arrays no longer appear in this file's Props.
import SubscriptionPlans from "../price-trends/SubscriptionPlans";
import type { API_ProductFaqs } from "@/interfaces";
// Visible Author byline (2026-09-15) — plain server component, no "use client",
// so it's a direct drop-in here. Porting production's 2026-06-17 wiring.
import AuthorsSection from "../../common/AuthorsSection";
import type { Author } from "@/lib/author/api";
// Latest Development (2026-09-15) — props-driven port of production's
// LatestDevelopmentInline.tsx (see file header for the delta).
import PtLatestDevelopment from "./PtLatestDevelopment";
// Popup-triggered Enquire CTA (2026-09-15) — replaces the plain <Link> to
// /pricerequest, matching production's 2026-08-25 popup CTA.
import PtEnquireTrigger from "./PtEnquireTrigger";
// Round-3 query-coverage redesign (2026-09-15) — see splitHeadedSections.ts.
import { splitHeadedSections, type HeadedSection } from "./splitHeadedSections";
// PtNavTab is a TYPE — keeps its static import (types erase at build, no chunk
// effect). The runtime component is dynamic'd below.
import type { PtNavTab } from "./PtSectionNav";
// ── Fix B (2026-05-25) — defer heavy below-fold client islands ────────────
// Both PtSectionNav (scroll-spy with IntersectionObserver) and ProductFaqs
// (the FAQs accordion with `useState`) ship their own client-JS chunks.
// next/dynamic(ssr:true) chunk-splits them out of the route's main bundle so
// the JS doesn't parse/execute during the LCP-critical phase. Markup still
// ships SSR → CLS-safe. SubscriptionPlans was considered but is a pure
// server component (no "use client") so it has no client-JS chunk to defer.
//
// Previous static imports (kept commented as the revert hook):
//   import ProductFaqs from "../price-trend-products/ProductFaqs";
//   import PtSectionNav, { PtNavTab } from "./PtSectionNav";
const PtSectionNav = dynamic(() => import("./PtSectionNav"));
const ProductFaqs = dynamic(() => import("../price-trend-products/ProductFaqs"));
// Mobile top-fixed Enquire-strip — 2026-05-27 replacement for the
// previous bottom-fixed `MobileCtaBar` (commented out below). Pinned to
// viewport top so it isn't hidden by the cookie strip / LiveChat /
// FloatingNav stack that anchors site-wide to the viewport bottom.
// Dynamic-imported to keep its small IO + matchMedia bundle out of
// the LCP-critical phase (matches the PtSectionNav / ProductFaqs
// defer pattern above).
const PtMobileCtaBar = dynamic(() => import("./PtMobileCtaBar"));
import {
  DatabaseSection,
  // Counters/ClientsSection/TestimonialsSection are no longer rendered
  // directly here — they now go through their Suspense-streaming wrappers
  // (CountersServer / ClientsServer / TestimonialsServer) below. Each wrapper
  // owns its own global fetch internally, so this file never touches the
  // counter-values / client-logos / testimonials API.
  HistoricalAccordion,
  ProductOverviewSection,
  MethodologySection,
  DemoSection,
  StillNeedHelp,
  RelatedReportsSection,
  RelatedNewsSection,
  WhyDatabaseSection,
  // ── Fix 3 (2026-05-25) — self-contained Suspense-streaming wrappers ──
  CountersServer,
  CountersFallback,
  ClientsServer,
  ClientsFallback,
  TestimonialsServer,
  TestimonialsFallback,
} from "./Sections";

// ── Props ────────────────────────────────────────────────────────────────
// Plain serialisable data resolved by the route — the FULL data surface of
// the production page (no list omitted; sections self-hide when empty).
export type PriceTrendCleanData = {
  productName: string;
  heading: string;
  categoryName: string;
  modifiedDate: string;
  url: string;
  // ProductID (2026-09-15) — needed by PtLatestDevelopment's "View More" fetch
  // and by PtEnquireTrigger's popup lead payload.
  productId?: string | number;
  analyticsDescription: string;
  // pt_table_data (2026-09-15) — real, quarterly-refreshed "{Product} Price
  // Trend Q_ YYYY" block, rendered at the top of the left column. Was fetched
  // but never wired into this route before (see page.tsx).
  ptTableData: string;
  otherDescription: string;
  metaDescription: string;
  priceTrendProductDetail: Record<string, unknown> | null;
  historicalPriceTrend: Record<string, string>[];
  productFaqs: Record<string, unknown>[];
  pcrReportList: Record<string, string>[];
  mcrReportList: Record<string, string>[];
  articleList: Record<string, string>[];
  // Latest Development (2026-09-15) — SSR first-page slice, porting production's
  // 2026-07-24+ feature (see PtLatestDevelopment.tsx).
  latestNews: Record<string, string>[];
  // Visible Author byline (2026-09-15) — hasPublicProfile-filtered list, porting
  // production's 2026-06-17 AuthorsSection wiring.
  authors: Author[] | null;
  // counterValues moved out of `data` (2026-05-25, Fix 3 redo) — it now arrives
  // as a Promise on Props (see below) and resolves under its own <Suspense>.
};

type Props = {
  data: PriceTrendCleanData;
  // ── Fix 3 (2026-05-25) — the three global fetches (counter values, client
  // logos, testimonials) are no longer passed through here. Each one lives
  // INSIDE its matching `CountersServer` / `ClientsServer` / `TestimonialsServer`
  // wrapper (see Sections.tsx) and streams in under its own <Suspense>. This
  // file's props stay minimal: just the page-detail `data` it composes the
  // sections from. Previously: `clientLogos: ClientLogos[]` +
  // `testimonials: TestimonialApiData[]` + `counterValues` on `data`.
};

// ── Enquire CTA card (visual shell KEPT VERBATIM — constraint #3; the CTA
// button itself now opens the request-sample popup instead of navigating to
// /pricerequest — 2026-09-15, porting production's 2026-08-25 popup CTA. The
// old `href` is kept as `pricerequestHref` on PtEnquireTrigger's sibling
// PtMobileCtaBar, which still navigates — only THIS in-card CTA changed, same
// scope discipline CLAUDE.md documents for the production popup rollout.) ──
const EnquireCard = ({
  productName,
  productId,
}: {
  productName: string;
  productId?: string | number;
}) => {
  const cardStyle: React.CSSProperties = {
    borderRadius: "16px",
    background:
      "radial-gradient(141.42% 141.42% at 0% 0%, rgba(61, 39, 0, 0.45) 0%, rgba(61, 39, 0, 0.00) 55%), radial-gradient(141.42% 141.42% at 100% 100%, rgba(61, 39, 0, 0.30) 0%, rgba(61, 39, 0, 0.00) 55%), linear-gradient(152deg, #061427 0%, #062234 55%, #684508 100%)",
  };
  const badgeStyle: React.CSSProperties = {
    borderRadius: "999px",
    border: "1px solid rgba(61, 39, 0, 0.40)",
    background: "rgba(173, 110, 0, 0.18)",
    color: "#FCD692",
    fontFamily: "Inter",
    fontSize: "10px",
    fontWeight: 700,
    lineHeight: "17.05px",
    letterSpacing: "1.6px",
    textTransform: "uppercase",
  };
  const headingStyle: React.CSSProperties = {
    color: "#FFF",
    textShadow: "0 0 24px rgba(61, 39, 0, 0.40)",
    fontFamily: "Inter",
    fontSize: "18px",
    fontWeight: 800,
    lineHeight: "normal",
  };
  const descStyle: React.CSSProperties = {
    color: "rgba(255, 255, 255, 0.72)",
    fontFamily: "Inter",
    fontSize: "12.5px",
    fontWeight: 400,
    lineHeight: "19px",
  };
  const ctaStyle: React.CSSProperties = {
    borderRadius: "999px",
    background: "#FFB83C",
    boxShadow:
      "0 0 0 1px rgba(255, 255, 255, 0.40) inset, 0 8px 24px -6px rgba(61, 39, 0, 0.80), 0 0 28px 0 rgba(61, 39, 0, 0.50)",
    color: "#06243A",
    fontFamily: "Inter",
    fontSize: "14px",
    fontWeight: 700,
    lineHeight: "normal",
    textAlign: "center",
  };

  return (
    <div style={cardStyle} className="p-5 md:p-6 flex flex-col gap-3.5">
      <span
        style={badgeStyle}
        className="self-start inline-flex items-center px-3 py-1"
      >
        LATEST PRICE TRENDS &middot; MARKET EXPERT ANALYSIS
      </span>
      <h2 style={headingStyle}>Need latest {productName} prices?</h2>
      <p style={descStyle}>
        Get real-time price assessments, periodic trends, forecasts and price
        driver insights across key global markets.
      </p>
      <PtEnquireTrigger
        productName={productName}
        productId={productId}
        style={ctaStyle}
        className="inline-flex items-center justify-center gap-2 px-5 py-3 mt-1 whitespace-nowrap hover:brightness-[1.03] transition-[filter]"
      >
        Unlock Price Insights Now
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </PtEnquireTrigger>
    </div>
  );
};

// ── Sidebar trust block (KEPT VERBATIM — DO NOT change) ─────────────────────
const TRUST_POINTS = [
  "Region-wise pricing across global markets",
  "Historical data, forecasts & price drivers",
  "Analyst-validated, procurement-ready intelligence",
];
const WhyCard = () => (
  <div className="rounded-2xl border border-gray-4 bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.04)]">
    <p className="text-xs font-semibold uppercase tracking-wider text-purple-1">
      Why Procurement Resource
    </p>
    <ul className="mt-3 space-y-3">
      {TRUST_POINTS.map((point) => (
        <li key={point} className="flex items-start gap-2.5">
          <svg
            className="mt-0.5 shrink-0 text-green-2"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M20 6 9 17l-5-5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-sm leading-6 text-black-2">{point}</span>
        </li>
      ))}
    </ul>
  </div>
);

// ── Banner (text-only → text LCP) ──────────────────────────────────────────
const Banner = ({
  productName,
  heading,
  categoryName,
  modifiedDate,
}: {
  productName: string;
  heading: string;
  categoryName: string;
  modifiedDate: string;
}) => (
  // `data-pt-clean-banner` (2026-05-27) — marker queried by PtMobileCtaBar's
  // IntersectionObserver to detect when the banner has scrolled fully above
  // the viewport top (= the moment the mobile top-fixed Enquire-strip turns
  // ON). No CSS dependency; pure DOM hook. The bare attribute on a
  // server-rendered element is in the SSR HTML from the first byte, so the
  // observer that mounts in the client island always finds a target.
  <section data-pt-clean-banner className="pr-gradient-1">
    {/* Container pattern MUST match the body sections (DatabaseSection, the
        two-column body, etc.): `stn-pad-x` (36px) on the OUTER full-width div,
        `max-w-7xl mx-auto` on an INNER div. Previously stn-pad-x + max-w-7xl
        were on the same element, so the 36px padding sat INSIDE the centred
        1280px box and pushed the banner text ~36px to the right of the header
        logo and the content below it (reported 2026-05-22). */}
    <div className="stn-pad-x py-10 md:py-14">
      <div className="">
        <BreadCrumbs>
          <BreadCrumb
            name="Home"
            classes="text-gray-2/100"
            href="/"
            separator={<span className="mx-1 text-gray-2">/</span>}
          />
          <BreadCrumb
            classes="text-gray-2/100"
            href="/price-trends"
            name="Price Trends"
            separator={<span className="mx-1 text-gray-2">/</span>}
          />
          <BreadCrumb name={productName} isCurrent />
        </BreadCrumbs>

        {/* xl-only H1 override (≥1280px): drop from the shared `.stn-h1` 43px
            down to 38px per request. `!` is required because `.stn-h1` (in the
            imported style.css implicit layer) outranks a plain utility on equal
            specificity + later source order. Scoped to THIS page only — the
            shared `.stn-h1` is untouched (used by ~48 other banners). */}
        <h1 className="stn-h1 xl:!text-[38px] mt-4 text-white">
          {productName} {heading}
        </h1>

        {/* Meta pills — static chips, nothing loads async. (Author chip will
          slot in here when the PT author API lands — same visual language.) */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {categoryName ? (
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-[2px]">
              {categoryName}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-[2px]">
            <span className="h-1.5 w-1.5 rounded-full bg-green-1" />
            Live market pricing
          </span>
          {modifiedDate ? (
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-[2px]">
              Updated {modifiedDate}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  </section>
);

// ── Mobile fixed CTA bar (OLD inline definition — replaced 2026-05-27) ──────
// This bottom-fixed strip was replaced by the new top-fixed `PtMobileCtaBar`
// client island (./PtMobileCtaBar.tsx). The bottom anchor was being visually
// buried by the trio of viewport-bottom floats (cookie-consent strip,
// LiveChat launcher, FloatingNav) on every `< lg` viewport, so the CTA was
// unreachable. The new island mirrors the production /resource-center/[slug]
// route's mobile Enquire-strip: top-fixed with a sentinel-based handoff to
// the sticky PtSectionNav (strip hides once the section nav pins).
//
// Kept here commented per repo rule "never delete old code". Revert hook:
// 1) Uncomment this definition.
// 2) Remove the `data-pt-clean-banner` attr from the Banner <section>.
// 3) Remove the `[data-pt-section-nav-sentinel]` div from PtSectionNav.tsx.
// 4) Swap `<PtMobileCtaBar ...>` for `<MobileCtaBar ...>` in the page tree.
// 5) Re-enable `.pt-clean-bottompad`'s `@apply pb-[76px] lg:pb-0` in
//    price-trend-clean.css.
// 6) Drop the `PtMobileCtaBar` dynamic import + its file.
//
// const MobileCtaBar = ({
//   productName,
//   href,
// }: {
//   productName: string;
//   href: string;
// }) => {
//   const barStyle: React.CSSProperties = {
//     background:
//       "radial-gradient(141.42% 141.42% at 0% 0%, rgba(61, 39, 0, 0.45) 0%, rgba(61, 39, 0, 0.00) 55%), linear-gradient(152deg, #061427 0%, #062234 55%, #684508 100%)",
//   };
//   const ctaStyle: React.CSSProperties = {
//     borderRadius: "999px",
//     background: "#FFB83C",
//     color: "#06243A",
//     fontFamily: "Inter",
//     fontSize: "13px",
//     fontWeight: 700,
//   };
//   return (
//     <div
//       style={barStyle}
//       className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 lg:hidden"
//     >
//       <div className="stn-pad-x flex items-center justify-between gap-3 py-2.5">
//         <p className="min-w-0 flex-1 truncate text-sm font-bold text-white">
//           Latest {productName} prices
//         </p>
//         <Link
//           href={href}
//           style={ctaStyle}
//           className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-4 py-2.5"
//         >
//           Enquire
//           <svg
//             width="14"
//             height="14"
//             viewBox="0 0 24 24"
//             fill="none"
//             aria-hidden="true"
//           >
//             <path
//               d="M5 12h14M13 6l6 6-6 6"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//         </Link>
//       </div>
//     </div>
//   );
// };

// ── Page composition ───────────────────────────────────────────────────────
const PriceTrendCleanPage = ({ data }: Props) => {
  const {
    productName,
    heading,
    categoryName,
    modifiedDate,
    url,
    productId,
    analyticsDescription,
    ptTableData,
    otherDescription,
    priceTrendProductDetail,
    historicalPriceTrend,
    productFaqs,
    pcrReportList,
    mcrReportList,
    articleList,
    latestNews,
    authors,
    // counterValues no longer on `data` (2026-05-25) — its promise streams in
    // under <Suspense> via CountersServer below.
  } = data;

  // Still used by PtMobileCtaBar, which deliberately keeps navigating to the
  // request-sample page rather than opening the popup — see the EnquireCard
  // comment above for the scope rationale.
  const pricerequestHref = url
    ? `/resource-center/${url}-price-trends/pricerequest`
    : "#";

  const analyticsHtml = wrapTagWithContainer(
    analyticsDescription || "",
    "table",
  );
  const ptTableHtml = wrapTagWithContainer(ptTableData || "", "table");

  const hasReports =
    (pcrReportList && pcrReportList.length > 0) ||
    (mcrReportList && mcrReportList.length > 0);

  // otherDescription heading split (2026-09-15) — computed here too (not just
  // inside ProductOverviewSection) purely to read off {id,label} pairs for the
  // nav tabs below. Same pure function, same input string as
  // ProductOverviewSection uses internally, so the ids it produces here are
  // guaranteed to match the anchors actually rendered — see
  // splitHeadedSections.ts + Sections.tsx.
  const OTHER_DESC_MARKER = "{{PRICE_TREND_PRODUCT_DETAIL}}";
  const otherDescChunks: (HeadedSection & { id: string; label: string })[] = otherDescription
    ? [
        ...splitHeadedSections(otherDescription.split(OTHER_DESC_MARKER)[0] || ""),
        ...splitHeadedSections(otherDescription.split(OTHER_DESC_MARKER)[1] || ""),
      ].filter(
        (c): c is HeadedSection & { id: string; label: string } => !!c.id && !!c.label,
      )
    : [];

  // Section-nav tabs — built server-side so only sections with data get a tab.
  // 2026-09-15 (round 3): expanded from 3 fixed tabs to a dynamic list that
  // mirrors the real named sections now on the page (query-coverage redesign,
  // informed by expertmarketresearch.com's many-anchored-sections pattern —
  // see the round-3 plan). Order matches page order top-to-bottom.
  const navTabs: PtNavTab[] = [
    ptTableData
      ? { label: "Latest Price Trend", targetId: "pt-price-trend-latest" }
      : null,
    analyticsDescription
      ? { label: "Regional Price Overview", targetId: "pt-regional-overview" }
      : null,
    historicalPriceTrend.length > 0
      ? { label: "Historical Price Trends", targetId: "pt-historical" }
      : null,
    ...otherDescChunks.map((c) => ({ label: c.label, targetId: c.id })),
    // Fallback single tab for the rare product whose OtherDescription has no
    // recognizable <h2>/<h3> at all — otherDescChunks is then empty and this
    // is the only way into that content. When chunks exist, they already
    // cover this same container's anchors, so this tab would just duplicate
    // the first chunk's scroll target.
    otherDescription && otherDescChunks.length === 0
      ? { label: "Product Overview", targetId: "pt-overview" }
      : null,
    // Spec grid (HS Code / CAS / Chemical Formula / Regional Coverage) — its
    // own anchor, separate from the prose chunks above (see Sections.tsx).
    priceTrendProductDetail
      ? { label: `${productName} Specifications`, targetId: "pt-specs" }
      : null,
    productFaqs && productFaqs.length > 0
      ? { label: "Key Questions Answered", targetId: "pt-faqs" }
      : null,
    hasReports ? { label: "Other Reports", targetId: "pt-reports" } : null,
  ].filter(Boolean) as PtNavTab[];

  return (
    // `.pt-clean-bottompad` reserves the mobile fixed-bar height (static → no
    // shift). Cleared at lg+.
    <div className="pt-clean-bottompad bg-white">
      <Banner
        productName={productName}
        heading={heading}
        categoryName={categoryName}
        modifiedDate={modifiedDate}
      />

      {/* ── Two-column body — analytics LEFT, sticky CTA rail RIGHT ──
          CSS-grid explicit placement: the CTA <aside> is first in DOM (above
          the fold on mobile) and placed into col 2 / row 1 on lg+ where it's
          sticky. The right-side cards (Enquire + Why) are unchanged.
          2026-09-15: PtLatestDevelopment now leads the left column (porting
          production's 2026-08-12 placement) — real, dated, product-specific
          content ahead of the CMS description. */}
      <div className="stn-pad-x py-9 md:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-10">
          <aside className="lg:col-start-2 lg:row-start-1">
            <div className="space-y-5 lg:sticky lg:top-2">
              <EnquireCard productName={productName} productId={productId} />
              <WhyCard />
            </div>
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            {/* pt_table_data (2026-09-15, round 3) — real, quarterly-dated
                "{Product} Price Trend Q_ YYYY" content, previously fetched but
                never rendered on this route. Placed first, matching where
                production's resource-center/[slug] renders it. */}
            {ptTableData ? (
              <article
                id="pt-price-trend-latest"
                className="pt-clean-prose scroll-mt-[100px]"
                dangerouslySetInnerHTML={{ __html: ptTableHtml }}
              />
            ) : null}
            <PtLatestDevelopment
              items={latestNews}
              productId={productId}
              productName={productName}
            />
            {analyticsDescription ? (
              <article
                id="pt-regional-overview"
                className="pt-clean-prose scroll-mt-[100px]"
                dangerouslySetInnerHTML={{ __html: analyticsHtml }}
              />
            ) : null}
          </div>
        </div>
      </div>

      {/* Sticky in-page nav — moved up (2026-09-15) to sit directly below the
          top content instead of after the generic DatabaseSection/Counters
          blocks, so it (and the real content it links to) is reached sooner. */}
      <PtSectionNav tabs={navTabs} />

      {/* ── Real, product-specific content cluster — reordered ahead of the
          generic marketing tail (2026-09-15, user feedback: the old order put
          ~2000-3600px of identical-on-every-product filler — DatabaseSection,
          Counters — before this, pushing Historical further down than a
          visitor searching for this exact commodity should have to scroll.
          Competitive research (expertmarketresearch.com) confirmed this
          content-before-marketing order is also the pattern that works for
          query/ranking coverage, not just UX.) ── */}
      <HistoricalAccordion productName={productName} items={historicalPriceTrend} />
      <ProductOverviewSection
        productName={productName}
        otherDescription={otherDescription}
        detail={priceTrendProductDetail}
      />
      {/* Reused FAQ accordion (client island, CLS-safe; self-hides when empty).
          id="pt-faqs" wraps it (component itself has no id) so it's
          nav-reachable. Heading overridden to restate the product name +
          EMR's "Key Questions Answered" framing instead of the shared
          component's generic "Frequently Asked Questions" default — other
          callers of ProductFaqs keep that default, unaffected. */}
      <div id="pt-faqs" className="scroll-mt-[100px]">
        <ProductFaqs
          productName={productName}
          faqs={productFaqs as unknown as API_ProductFaqs[]}
          heading={`${productName} Price Trends — Key Questions Answered`}
        />
      </div>
      {/* Visible Author byline (2026-09-15) — porting production's 2026-06-17
          AuthorsSection; self-hides when there are no public-profile authors. */}
      <AuthorsSection authors={authors} className="bg-gray-1 py-10" />
      <RelatedReportsSection pcr={pcrReportList} mcr={mcrReportList} />
      <RelatedNewsSection articles={articleList} />

      {/* ── Generic / identical-across-every-product marketing tail — moved
          below the real content cluster above (2026-09-15). Same components,
          same content, just reordered. ── */}
      <DatabaseSection productName={productName} url={url} />
      {/* Counters — streamed in via Suspense (Fix 3, 2026-05-25). The
          counter-values fetch lives INSIDE CountersServer; this file never
          touches it. Fallback reserves 3×128px so the swap is CLS-neutral. */}
      <Suspense fallback={<CountersFallback />}>
        <CountersServer />
      </Suspense>
      <MethodologySection />
      <WhyDatabaseSection />

      {/* Reused subscription plans (url-driven CTA) */}
      <SubscriptionPlans url={url || undefined} />

      <DemoSection />
      <StillNeedHelp />
      {/* Clients + Testimonials — Suspense-streamed (Fix 3, 2026-05-25). Each
          wrapper owns its own global fetch; this file never touches the
          clients / testimonials API. Fallbacks reserve the resolved sections'
          footprints (152px logo strip / 280px testimonial row) → CLS-neutral. */}
      <Suspense fallback={<ClientsFallback />}>
        <ClientsServer />
      </Suspense>
      <Suspense fallback={<TestimonialsFallback />}>
        <TestimonialsServer />
      </Suspense>

      {/* Mobile top-fixed Enquire-strip — 2026-05-27 (replaces the
          bottom-anchored MobileCtaBar that was getting buried under the
          cookie / LiveChat / FloatingNav viewport-bottom stack on
          < lg viewports). Hides automatically once <PtSectionNav>
          pins; see PtMobileCtaBar.tsx + the data-attrs threaded
          on the Banner + PtSectionNav. */}
      <PtMobileCtaBar productName={productName} href={pricerequestHref} />
    </div>
  );
};

export default PriceTrendCleanPage;
