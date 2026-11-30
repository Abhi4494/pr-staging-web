"use client";

import React, { use } from "react";

// import Application from "@/components/ui/sections/preseability-report/application";
// import PreseabilityReportBanner from "@/components/ui/sections/preseability-report/Banner";
// import ExtLinks from "@/components/ui/sections/preseability-report/ExtLinks";
// // import ManufacturingDetails from "@/components/ui/sections/preseability-report/ManufacturingDetails";
// import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
// import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
// // import LoaderV3 from "@/components/ui/common/loader/LoaderV3";
// import RenderPopUp from "@/components/ui/common/popups";
import SectionLinks from "@/components/ui/sections/preseability-report/SectionLinks";
import ProductDetails from "@/components/ui/sections/preseability-report/ProductDetails";
import ProductOverview from "@/components/ui/sections/preseability-report/ProductOverview";
import Report from "@/components/ui/sections/preseability-report/Report";
import { transformSlug } from "@/utils/helpers";
import { PCRPricingPlan, API_ProductFaqs } from "@/interfaces";
import { useLayoutProps, useLayoutProp } from "@/providers/LayoutPropsProvider";
import type { LatestDevelopmentItem } from "@/components/ui/common/LatestDevelopmentsView";
// Shared dynamic FAQ accordion (2026-05-19 — PCR product pass). Built for
// /resource-center/[slug], made route-portable via heading props; already
// reused on /reports/[slug] (MCR) and /cost-analysis/[slug] (PCR report).
// Same {id, faq_heading, faq_content} accordion body; heading override
// matches the PCR-report (cost-analysis) treatment — no band bg, left
// aligned, stn-h3 / purple-1 / Lora — so the two PCR family routes share
// the same FAQ visual rhythm. Data source: `product_faqs` on
// `product/production-cost-report`, threaded through fetchPostProductsDetail
// → LayoutPropsProvider → useLayoutProps as `productFaqs`. When the array
// is empty (older deployments / products with no FAQs configured), the
// component returns null — no shell, CLS-safe.
import ProductFaqs from "@/components/ui/sections/price-trend-products/ProductFaqs";
// Author Module (2026-06-04 — PCR PRODUCT pass). Filtered authors set on the
// provider by the server layout; read here and handed to <Report/>, which
// renders the author card just above its "Need more help" block (user spec).
import type { Author } from "@/lib/author/api";

const seclinks = [
  {
    index: 1,
    secId: "product-overview-section",
    label: "Product Overview",
    isActive: false,
  },
  // {
  //   index: 2,
  //   secId: "application-section",
  //   label: "Application",
  //   isActive: false,
  // },
  // {
  //   index: 3,
  //   secId: "manufacturing-details-section",
  //   label: "Manufacturing Details",
  //   isActive: false,
  // },
  {
    index: 4,
    secId: "reports-section",
    label: "Reports",
    isActive: false,
  },
  {
    index: 5,
    secId: "pricing-details-section",
    label: "Pricing Details",
    isActive: false,
  },
];

function PreseabilityProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  // const productName = slug.slice(0, 1).toUpperCase() + slug.slice(1);
  // const [productDetails, setProductDetails] = React.useState<
  //   Record<string, unknown>
  // >({});
  // const [validProduct, setValidProduct] = React.useState<boolean>(false);
  // const [loading, setLoading] = React.useState<boolean>(true);
  // const [popUpName, setPopUpName] = React.useState<string>("");
  // const [isOpen, setIsOpen] = React.useState<boolean>(false);

  // const howToOrderReportRef = React.useRef<HTMLElement | null>(null);

  // function handleHowToOrderReport() {
  //   if (howToOrderReportRef.current) {
  //     howToOrderReportRef.current.scrollIntoView({
  //       behavior: "smooth", // Smooth scrolling
  //       block: "start", // Align to the top of the section
  //     });
  //   }
  // }

  // function handlePopUpOpen(popUpName: string) {
  //   if (popUpName === "") {
  //     setIsOpen(false);
  //     return;
  //   }
  //   setPopUpName(popUpName);
  //   setIsOpen(true);
  // }

  const { productDetails } =
    useLayoutProps<Record<string, Record<string, unknown>>>();

  // "Latest Developments" SSR first-page items, set on the provider by the
  // server layout (owner_type="pcr-product"). Read via useLayoutProp so the
  // array type doesn't fight the `productDetails` generic above. Defaults to []
  // → the card's empty-state gate hides it on no-data/error.
  const latestNews =
    useLayoutProp<LatestDevelopmentItem[]>("latestNews") ?? [];

  // Author Module: filtered authors (post-`hasPublicProfile`) from the layout.
  // Passed to <Report/> so the author card renders above its "Need more help"
  // block. null/empty → Report's AuthorsSection self-hides (no shell, CLS-safe).
  const authors = useLayoutProp<Author[]>("authors") ?? null;

  const productName = (productDetails.name as string) || transformSlug(slug);

  // ------------------------------------------------------------------
  // Conditional "Reports" tab (2026-05-19).
  //
  // Not every PCR product ships with a report listing — for those, the
  // backend returns `reportList` as an empty array (or omits it). Showing
  // the navbar "Reports" tab on a product with zero reports would scroll
  // the user into an empty stub (just an `<h2>{name} Reports</h2>` band
  // with no items beneath), which reads as broken.
  //
  // Approach:
  //   - Detect "no reports" here (single source of truth at the page
  //     level — both the navbar tab AND the in-section heading are
  //     gated off the same boolean).
  //   - Filter the Reports entry out of `seclinks` so the floating
  //     section navbar (SectionLinks) doesn't render it. Filter returns
  //     a new array, the module-scope `seclinks` const is untouched.
  //   - Pair with the matching gate inside Report.tsx, which hides the
  //     heading band + descriptor line + list iteration when this is
  //     false, while keeping ReportFAQ + "Need more help?" rendered.
  //
  // We intentionally do NOT remove the `<section id="reports-section">`
  // wrapper itself — ReportFAQ and the "Need more help?" block still
  // live inside it and are valuable on a product without reports.
  // Because the section element stays mounted, the IntersectionObserver
  // in SectionLinks only ever observes whatever tabs we hand it (it
  // iterates `seclinks` not the DOM), so filtering the tab cleanly
  // removes both the click target AND the scroll-tracking for it.
  // ------------------------------------------------------------------
  const reportList = productDetails.reportList as
    | Record<string, unknown>[]
    | undefined;
  const hasReports = Array.isArray(reportList) && reportList.length > 0;
  const filteredSeclinks = hasReports
    ? seclinks
    : seclinks.filter((link) => link.secId !== "reports-section");

  return (
    <>
      {/* {popUpName && (
        <RenderPopUp
          popUpName={popUpName}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          apiEndPoint="pcrproduct"
          productId={productDetails.id as string}
        />
      )}
      <PreseabilityReportBanner
        h1Text={`${productName} ${productDetails.titleSuffix || ""}` as string}
        productName={productName}
      /> */}
      {/* <ExtLinks
        handleHowToOrderReport={handleHowToOrderReport}
        handlePopUpOpen={handlePopUpOpen}
        requestSampleLink={`${slug}/request-sample`}
      /> */}
      {/* Pass the report-aware filtered list — when `hasReports` is false
          the "Reports" entry is stripped, so the floating section navbar
          renders without it. See the block above for the full rationale. */}
      <SectionLinks seclinks={filteredSeclinks} />
      <ProductOverview
        productId={productDetails.id as string}
        productName={productName}
        overview={productDetails.productOverview as string}
        pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
        altText={
          `${productName} ${productDetails.titleSuffix || "Production Cost Reports"}` as string
        }
        // SSR "Latest Developments" first page (owner_type="pcr-product").
        // Already []-gated → the sidebar card self-hides on no-data/error.
        latestNews={latestNews}
      />
      <ProductDetails
        productName={productName}
        reportDetails={productDetails.reportDetails as string | TrustedHTML}
      />
      {/* <Application /> */}
      {/* <ManufacturingDetails productName={productName} /> */}
      {/*
        Shared FAQ accordion (2026-05-19 — PCR product pass). Sits between
        ProductDetails and the legacy <Report/> section (which renders the
        report list + KeyQuestion HTML blob via ReportFAQ). Order mirrors
        the cost-analysis layout: NEW structured accordion BEFORE legacy
        HTML FAQ, so the two never visually conflict on products that ship
        with both. Data: `product_faqs` from product/production-cost-report
        (snake_case → camelCased on the API boundary in fetchPostProductsDetail).
        Empty/missing on a given product → ProductFaqs returns null and the
        section is invisible (no shell, no CLS). Heading treatment 1:1 with
        the cost-analysis route (PCR-family visual consistency): no band
        background, left-aligned, stn-h3 / font-normal / purple-1 / Lora.
        `stn-pad-x` on the heading band lines its left edge up with the
        accordion cards below.
      */}
      <ProductFaqs
        sectionBandClassName="py-0"
        faqs={productDetails.productFaqs as API_ProductFaqs[] | null}
        headingBgClassName=""
        headingAlign="left"
        headingTextClassName="stn-h3 font-normal! text-purple-1 main-lora"
        headingBandClassName="stn-pad-x pb-0"
      />
      <Report
        productName={productName}
        reportList={productDetails.reportList as Record<string, unknown>[]}
        faqs={productDetails.keyQuestions as string | TrustedHTML}
        // Author Module — author card renders inside Report, just above its
        // "Need more help" block (user spec 2026-06-04).
        authors={authors}
      />
      {/* <PricingDetails
        productId={productDetails.id as string}
        pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
        dynamicFeatures={!!productDetails.pricingDetails}
      />
      <OrderReport ref={howToOrderReportRef as React.Ref<HTMLDivElement>} /> */}
    </>
  );
}

export default PreseabilityProductDetail;
