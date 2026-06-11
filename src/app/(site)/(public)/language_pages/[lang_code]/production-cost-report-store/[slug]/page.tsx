"use client";

// Localized PCR-PRODUCT detail page (the {children} of the localized layout).
// Mirrors the EN page at
//   src/app/(site)/(public)/production-cost-report-store/[slug]/page.tsx
// 1:1, with one addition: it reads the API `static_words` map off
// LayoutPropsProvider (set by the localized layout) and threads it into the
// section components so their chrome localizes. The shared chrome OUTSIDE
// {children} — banner, ExtLinks, pricing, order-report — is localized by
// <PCRPageContainer/> reading the same provider value, so this file only owns
// the in-flow sections (overview / FAQ / report).
//
// staticWords is undefined on the EN route, so this exact file would render
// English there too — but EN keeps its own page.tsx untouched; this copy exists
// only under language_pages/ per the "shared component tree, per-route thin
// page" pattern used by the cost-analysis + resource-center localized routes.
import React, { use } from "react";

import SectionLinks from "@/components/ui/sections/preseability-report/SectionLinks";
import ProductDetails from "@/components/ui/sections/preseability-report/ProductDetails";
import ProductOverview from "@/components/ui/sections/preseability-report/ProductOverview";
import Report from "@/components/ui/sections/preseability-report/Report";
import { transformSlug } from "@/utils/helpers";
import { PCRPricingPlan, API_ProductFaqs } from "@/interfaces";
import { useLayoutProps, useLayoutProp } from "@/providers/LayoutPropsProvider";
import type { LatestDevelopmentItem } from "@/components/ui/common/LatestDevelopmentsView";
import ProductFaqs from "@/components/ui/sections/price-trend-products/ProductFaqs";
import type { Author } from "@/lib/author/api";
import type { PCRStaticWords } from "@/lib/pcr/lang";

// Section-navbar entries. Second static-words batch (2026-06-11) added keys for
// all three labels, so they now localize on the localized tree. The array is
// built INSIDE the component below (it needs `staticWords`); this module-level
// copy is kept commented for reference per the repo "never delete old code"
// rule. OLD:
//   const seclinks = [
//     { index: 1, secId: "product-overview-section", label: "Product Overview", isActive: false },
//     { index: 4, secId: "reports-section", label: "Reports", isActive: false },
//     { index: 5, secId: "pricing-details-section", label: "Pricing Details", isActive: false },
//   ];

function LocalizedPreseabilityProductDetail({
  params,
}: {
  params: Promise<{ lang_code: string; slug: string }>;
}) {
  const { slug } = use(params);

  const { productDetails } =
    useLayoutProps<Record<string, Record<string, unknown>>>();

  const latestNews =
    useLayoutProp<LatestDevelopmentItem[]>("latestNews") ?? [];

  const authors = useLayoutProp<Author[]>("authors") ?? null;

  // Localized UI strings, set on the provider by the localized layout. undefined
  // for an untranslated product → every section falls back to English.
  const staticWords = useLayoutProp<PCRStaticWords>("staticWords");

  // Localized section-navbar entries (2026-06-11). undefined staticWords (EN /
  // untranslated) → each label falls back to its English literal so the navbar
  // reads identically to the EN page.
  const seclinks = [
    {
      index: 1,
      secId: "product-overview-section",
      label: staticWords?.product_overview || "Product Overview",
      isActive: false,
    },
    {
      index: 4,
      secId: "reports-section",
      label: staticWords?.reports || "Reports",
      isActive: false,
    },
    {
      index: 5,
      secId: "pricing-details-section",
      label: staticWords?.pricing_details || "Pricing Details",
      isActive: false,
    },
  ];

  const productName = (productDetails.name as string) || transformSlug(slug);

  // Conditional "Reports" tab — same gate as the EN page: hide the tab when the
  // product ships no report listings so the user can't scroll into an empty
  // section.
  const reportList = productDetails.reportList as
    | Record<string, unknown>[]
    | undefined;
  const hasReports = Array.isArray(reportList) && reportList.length > 0;
  const filteredSeclinks = hasReports
    ? seclinks
    : seclinks.filter((link) => link.secId !== "reports-section");

  return (
    <>
      <SectionLinks seclinks={filteredSeclinks} />
      <ProductOverview
        productId={productDetails.id as string}
        productName={productName}
        overview={productDetails.productOverview as string}
        pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
        altText={
          `${productName} ${productDetails.titleSuffix || "Production Cost Reports"}` as string
        }
        latestNews={latestNews}
        // Localized pricing-card + latest-developments labels.
        staticWords={staticWords}
      />
      <ProductDetails
        productName={productName}
        reportDetails={productDetails.reportDetails as string | TrustedHTML}
        // Localized "Product Details" heading (2026-06-11); undefined → English.
        staticWords={staticWords}
      />
      <ProductFaqs
        sectionBandClassName="py-0"
        faqs={productDetails.productFaqs as API_ProductFaqs[] | null}
        headingBgClassName=""
        headingAlign="left"
        headingTextClassName="stn-h3 font-normal! text-purple-1 main-lora"
        headingBandClassName="stn-pad-x pb-0"
        // Localized FAQ heading; undefined → component default
        // ("Frequently Asked Questions"), same as the EN route.
        heading={
          staticWords?.frequently_asked_questions || "Frequently Asked Questions"
        }
      />
      <Report
        productName={productName}
        reportList={productDetails.reportList as Record<string, unknown>[]}
        faqs={productDetails.keyQuestions as string | TrustedHTML}
        authors={authors}
        // Localized AuthorsSection labels.
        staticWords={staticWords}
      />
    </>
  );
}

export default LocalizedPreseabilityProductDetail;
