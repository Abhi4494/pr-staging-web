"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Children } from "@/types";
import { transformSlug } from "@/utils/helpers";
import { useLayoutProps, useLayoutProp } from "@/providers/LayoutPropsProvider";
import PreseabilityReportBanner from "./Banner";
import ExtLinks from "./ExtLinks";
import { PCRPricingPlan } from "@/interfaces";
// Author Module (2026-06-04 — PCR PRODUCT pass). `authors` is read here only
// to feed the banner byline pill (WrittenBySection). The below-content author
// CARD is rendered inside <Report/> (just above the "Need more help" block,
// per user spec 2026-06-04) — not here — so it sits above that contact block
// instead of after the whole content tree.
import type { Author } from "@/lib/author/api";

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
          />
        )}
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
        />
        <ExtLinks
          handleHowToOrderReport={handleHowToOrderReport}
          handlePopUpOpen={handlePopUpOpen}
          requestSampleLink={`${slug}/request-sample`}
        />
        {children}
        <PricingDetails
          productId={productDetails.id as string}
          pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
          dynamicFeatures={!!productDetails.pricingDetails}
        />
        <OrderReport ref={howToOrderReportRef as React.Ref<HTMLDivElement>} />
      </>
      {/* <div className="Pcr-container-made">{children}</div> */}
    </>
  );
}

export default PCRPageContainer;
