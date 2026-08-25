"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Children } from "@/types";
import { transformSlug } from "@/utils/helpers";
import { useLayoutProps, useLayoutProp } from "@/providers/LayoutPropsProvider";
import PreseabilityReportBanner from "./Banner";
// 2026-08-25 — publishes the in-banner request-sample popup opener on context;
// the two BannerCta instances inside the banner consume it. See the wrapper
// note at the JSX below.
import { BannerSamplePopupProvider } from "../../common/BannerSamplePopup";
import ExtLinks from "./ExtLinks";
import { PCRPricingPlan } from "@/interfaces";
// Author Module (2026-06-04 — PCR PRODUCT pass). `authors` is read here only
// to feed the banner byline pill (WrittenBySection). The below-content author
// CARD is rendered inside <Report/> (just above the "Need more help" block,
// per user spec 2026-06-04) — not here — so it sits above that contact block
// instead of after the whole content tree.
import type { Author } from "@/lib/author/api";
// Localized PCR-product chrome (2026-06-10 — lang-conversion wired live). The
// API-translated `static_words` map + the lang-prefixed request-sample href are
// set on LayoutPropsProvider by the LOCALIZED layout
// (language_pages/[lang_code]/production-cost-report-store/[slug]). The EN
// layout sets neither, so both reads below are undefined on the EN tree → every
// child falls back to its English literal / EN href and the EN render is
// byte-identical.
import type { PCRStaticWords } from "@/lib/pcr/lang";

// Lazy load below-the-fold components
const PricingDetails = dynamic(() => import("./PricingDetails"), {
  loading: () => (
    <div className="h-[500px] bg-gray-100 animate-pulse rounded-lg" />
  ),
});

const OrderReport = dynamic(() => import("./OrderReport"), {
  loading: () => (
    <div className="h-[300px] bg-gray-100 animate-pulse rounded-lg" />
  ),
});

// Lazy load popup - only needed when user clicks
const RenderPopUp = dynamic(() => import("../../common/popups"), {
  ssr: false,
});

interface Props {
  children: Children;
  slug: string;
}

function PCRPageContainer(props: Props) {
  const { children, slug } = props;

  const [popUpName, setPopUpName] = React.useState<string>("");
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const howToOrderReportRef = React.useRef<HTMLElement | null>(null);

  function handleHowToOrderReport() {
    if (howToOrderReportRef.current) {
      howToOrderReportRef.current.scrollIntoView({
        behavior: "smooth", // Smooth scrolling
        block: "start", // Align to the top of the section
      });
    }
  }

  function handlePopUpOpen(popUpName: string) {
    if (popUpName === "") {
      setIsOpen(false);
      return;
    }
    setPopUpName(popUpName);
    setIsOpen(true);
  }

  const { productDetails } =
    useLayoutProps<Record<string, Record<string, unknown>>>();

  // Author Module: filtered authors set on the provider by the server layout
  // (already gated through `hasPublicProfile`). Read via useLayoutProp so the
  // array type doesn't fight the `productDetails` generic above. Defaults to
  // null → banner byline pill + below-content card both self-hide on
  // no-data/error.
  const authors = useLayoutProp<Author[]>("authors") ?? null;

  // Localized chrome (2026-06-10). Set ONLY by the localized layout; undefined
  // on the EN tree → all children fall back to English literals / EN hrefs.
  const staticWords = useLayoutProp<PCRStaticWords>("staticWords");
  // Absolute lang-prefixed request-sample href (e.g.
  // /es/production-cost-report-store/ammonia/request-sample). EN layout sets
  // nothing → falls back to the original relative `${slug}/request-sample`,
  // keeping the EN ExtLinks/Banner deep-links byte-identical.
  const requestSampleHref = useLayoutProp<string>("requestSampleHref");

  const productName = (productDetails.name as string) || transformSlug(slug);

  // Visible-breadcrumb label for the PCR detail banner.
  // Previously the banner's last <BreadCrumb> hard-coded `productName`,
  // which doesn't match the editorial label the SEO team curates in
  // `seoData.BreadCrumb` (and which the BreadcrumbList JSON-LD schema
  // in layout.tsx already consumes — see `seoData?.BreadCrumb || productName`
  // at production-cost-report-store/[slug]/layout.tsx:116). We mirror that
  // exact precedence here so the visible crumb and the schema agree on
  // the same string. `seoData` is part of the cached `resp` payload that
  // layout.tsx hands into LayoutPropsProvider as `productDetails`, so no
  // extra fetch is needed.
  const seoData = productDetails.seoData as
    | { BreadCrumb?: string | null }
    | undefined;
  const breadcrumbLabel = seoData?.BreadCrumb || productName;

  return (
    <>
      <>
        {popUpName && (
          <RenderPopUp
            popUpName={popUpName}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            apiEndPoint="pcrproduct"
            productId={productDetails.id as string}
            resourceName={productName}
            resourceCategory="Product"
            // 2026-08-25 — same suffix the page's own H1 uses below
            // (`HeadingForProductionCost`), so the popup header reads
            // "<Product> Production Cost Report" rather than the bare name.
            // Cast matches the H1 line below — `productDetails` is a loose
            // record from LayoutPropsProvider, so its fields arrive as `{}`.
            titleSuffix={(productDetails.titleSuffix as string) || ""}
          />
        )}
        {/* 2026-08-25 — banner-CTA popup scope. Both BannerCta instances inside
            <PreseabilityReportBanner/> (the desktop one under the book image and
            the `lg:hidden` mobile twin) now open the request-sample popup
            instead of navigating to `/production-cost-report-store/<slug>/
            request-sample`. ExtLinks below is deliberately OUTSIDE this wrapper
            — its request-sample link keeps navigating, per user spec.
            `apiEndPoint`/`ProductId`/`resourceCategory` mirror what the PCR
            PRODUCT request-sample page form submits (see
            preseability-report/request-sample/RequestSample.tsx: "pcrproduct",
            ProductId = productDetails.id, resourceCategory "Product").
            OLD (preserved per repo rule "never delete old code") — the banner
            below was rendered directly, with no wrapper. */}
        <BannerSamplePopupProvider
          productName={productName}
          // Same suffix the H1 and RenderPopUp above already use, so the popup
          // header reads "<Product> Production Cost Report".
          titleSuffix={(productDetails.titleSuffix as string) || ""}
          apiEndPoint="pcrproduct"
          ProductId={productDetails.id as string}
          resourceCategory="Product"
          // Freshworks identity copied VERBATIM from this page's own
          // request-sample form (preseability-report/request-sample/
          // RequestSample.tsx → additionalData). `cf_report_name` needs no
          // override: that form sends `productDetails.name`, which is exactly
          // what `productName` above resolves to.
          formId="pcr-product-request-sample-form"
          queryType="Request Sample - Product"
        >
        <PreseabilityReportBanner
          h1Text={
            `${productName} ${productDetails.titleSuffix || ""}` as string
          }
          productName={productName}
          // Author Module (2026-06-04): byline authors threaded to the banner
          // so WrittenBySection renders the dark "Written By <Name>" pill
          // beside the "Last Updated" line — mirrors the MCR / cost-analysis
          // banner. null/empty → WrittenBySection shows only the date line
          // (or nothing if the date is blank too).
          authors={authors}
          // "Last Updated <date>" — API ModifiedDate surfaced by
          // fetchPostProductsDetail as `lastUpdated`.
          lastUpdated={productDetails.lastUpdated as string | null | undefined}
          // 2026-05-27 — threaded so the in-banner BannerCta can build
          // the `/production-cost-report-store/${slug}/request-sample`
          // deep-link.
          slug={slug}
          // Editorial breadcrumb label (seoData.BreadCrumb with productName
          // fallback). Threaded so the visible last crumb in Banner matches
          // the BreadcrumbList JSON-LD already emitted in layout.tsx — see
          // the derivation note above on `breadcrumbLabel`.
          breadcrumb={breadcrumbLabel}
          // Localized chrome (2026-06-10). undefined on EN → WrittenBySection
          // labels + the in-banner CTA href stay English / EN-pathed.
          staticWords={staticWords}
          requestSampleHref={requestSampleHref}
        />
        </BannerSamplePopupProvider>
        <ExtLinks
          handleHowToOrderReport={handleHowToOrderReport}
          handlePopUpOpen={handlePopUpOpen}
          // Localized: absolute lang-prefixed href from the provider; EN: the
          // original relative `${slug}/request-sample` (byte-identical).
          requestSampleLink={requestSampleHref || `${slug}/request-sample`}
          staticWords={staticWords}
        />
        {children}
        <PricingDetails
          productId={productDetails.id as string}
          pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
          dynamicFeatures={!!productDetails.pricingDetails}
          staticWords={staticWords}
        />
        <OrderReport
          ref={howToOrderReportRef as React.Ref<HTMLDivElement>}
          staticWords={staticWords}
        />
      </>
      {/* <div className="Pcr-container-made">{children}</div> */}
    </>
  );
}

export default PCRPageContainer;
