import { fetchPostProductReportSummary } from "@/lib/pcr/api";
import { buildHreflangAlternates } from "@/lib/pcr/lang";
import type { LanguageVersion } from "@/lib/localization/types";
import { SeoMetaDeta, UrlParams } from "@/types";
import ReportFAQ from "@/components/ui/common/ReportFAQ";
import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
import Banner from "@/components/ui/sections/report-sample/banner";
// 2026-08-25 — client provider that owns the in-banner request-sample popup
// and publishes its opener on context for the banner pill. See the wrapper note
// in the JSX below.
import { BannerSamplePopupProvider } from "@/components/ui/common/BannerSamplePopup";
import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";
import { fetchPostPricingDetails } from "@/lib/common/api";
// "Latest Developments" card (2026-06-01): SSR first-page (limit 4) fetch for
// the right-column news card on this PCR report (cost-analysis) page.
// owner_type="pcr-report", owner_id=reportDetail.id. Returns the items array
// already gated to [] on error/non-200/no-data → card hides cleanly when the
// endpoint has nothing (or isn't live yet). See api.sever.ts.
import { fetchServerLatestNewsFirstPage } from "@/lib/price-trends/api.sever";
import React from "react";
import ReportOverview from "@/components/ui/sections/report-sample/ReportOverview";
import { notFound } from "next/navigation";
import { pageNotFound, pageTemporarilyUnavailable, seoImage, seoImageObj } from "@/utils/helpers";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateCostAnalysisReportSchema } from "@/lib/seo-data/costAnalysisReportSchema";
import { generateCostAnalysisProductSchema } from "@/lib/seo-data/costAnalysisProductSchema";
// Author Module wiring (2026-04-27 — PCR pass):
//   `fetchPCReportAuthors` → POST report/pcr/report-authors. Cached 1h via
//     createCachedHandler; returns null on any failure (handler swallows
//     errors so the page can't crash on a bad authors response).
//   `hasPublicProfile` → editorial gate set 2026-04-25: only authors with
//     BOTH author_slug AND linkedin_url are surfaced anywhere on the page.
//   `Author` type → shared SUMMARY shape used by AuthorsSection /
//     WrittenBySection / future /author/[slug] page (single source of truth).
import {
  fetchPCReportAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
// Author Module JSON-LD (2026-04-27 — PCR pass):
//   `generateAuthorsPersonSchemas` builds Person nodes for each filtered
//   author. The nodes are spread into the page's @graph alongside
//   breadcrumb/report/product schemas; their stable `@id`s
//   (`<base>/author/<slug>#person`) are referenced from the Report
//   schema's `author` field via the `authorRefs` param so Google can
//   resolve the article-author attribution it needs for E-E-A-T.
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";
// Author Module UI (2026-04-27 — PCR pass, position revised):
//   Below-report card moved from inside ReportOverview's grid to the
//   layout level between ReportFAQ and PricingDetails per user spec.
//   See `src/components/ui/common/AuthorsSection.tsx` for layout rules
//   (1 author = full-width card; 2+ = lg:grid-cols-2 grid; null/empty
//   renders nothing).
import AuthorsSection from "@/components/ui/common/AuthorsSection";
// Shared dynamic FAQ accordion (built for /resource-center/[slug], made
// route-portable via heading props; reused on /reports/[slug]). Same
// accordion body here, MCR-style heading (no band bg, left-aligned,
// stn-h3/purple-1). Data: report/pcr/report-summary `report_faqs`
// (empty until backend fills it → component renders null, no shell/CLS).
import ProductFaqs from "@/components/ui/sections/price-trend-products/ProductFaqs";
import { API_ProductFaqs } from "@/interfaces";
// FAQPage JSON-LD (2026-06-01) — built from the same `report_faqs` array the
// visible <ProductFaqs/> accordion uses (see resource-center for the pattern).
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";

// ISR (2026-06-22 — LCP roadmap, RD-detail batch). See the full rationale on
// /resource-center/[slug]/page.tsx. Short version: this route was rendering
// fully dynamically (no `generateStaticParams` + no `revalidate` → Next has no
// cached copy to serve, so every request re-renders), which made field TTFB the
// dominant share of the failing mobile LCP. NOTE the directive lives HERE on the
// LAYOUT, not page.tsx: the PCR-report page.tsx is a "use client" component
// (segment config is server-only and ignored there), and this server layout is
// what does the SSR report-summary fetch + renders the banner/H1 LCP element.
// `revalidate = 300` makes Next render each slug once, cache the output for
// 5 min, and serve hits from cache with near-zero TTFB. Matches the homepage
// (revalidate = 300). Reversible — delete this line to return to dynamic SSR.
export const revalidate = 300;

// ISR ELIGIBILITY (2026-06-22 — the half of the fix the first pass missed).
// `revalidate` ALONE is inert on a dynamic `[slug]` segment: verified on a clean
// local prod build + `next start` that this route still served
// `Cache-Control: private, no-cache, no-store` (no `x-nextjs-cache`) with the
// build table marking it `ƒ (Dynamic)` + a BLANK Revalidate column. In Next 15 a
// parametric route only becomes ISR-eligible when it ALSO exports
// `generateStaticParams`; without it there is no static-generation pass for the
// cache to attach to. Returning `[]` prerenders ZERO slugs at build (build stays
// fast — no enumerating every report) while flipping the segment into ISR mode:
// `dynamicParams` defaults to true, so the first hit for any slug renders
// on-demand AND caches for `revalidate` seconds. Confirmed locally: route flips
// to `● (SSG)` and serves `s-maxage=300` + `x-nextjs-cache: MISS→HIT`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const body = { url: slug };

  let response;
  try {
    response = (await fetchPostProductReportSummary(body)) as {
      seoData: SeoMetaDeta & { language_versions?: LanguageVersion[] };
      reportDetail: Record<string, unknown>;
    };
  } catch {
    // Transient failure: fallback metadata. The layout body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  // Crash-hardening (2026-07-29): guard `!response` BEFORE destructuring.
  // `fetchPostProductReportSummary` returns a truthy Error object on failure
  // today (so this survives), but if its contract is ever normalized to null
  // this destructure would throw a 500 — guard defensively. Returning the
  // shared noindex pageNotFound object also aligns the bogus-slug title with
  // the other RD routes instead of the parent "Cost Analysis" listing title.
  if (!response) return pageNotFound;
  const { seoData } = response;

  if (!seoData) return pageNotFound;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const hreflangLanguages = buildHreflangAlternates(
    seoData.language_versions as LanguageVersion[] | undefined,
    baseUrl,
  );

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
      ...(hreflangLanguages ? { languages: hreflangLanguages } : {}),
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const body = { url: slug };

  // ----------------------------------------------------------------------
  // Parallel fetch: report summary + authors. Both depend on `slug` only,
  // so there's no reason to await them serially. Mirrors the MCR pattern
  // in `src/app/reports/[slug]/layout.tsx`.
  //   - summary failure → notFound() below (page must die)
  //   - authors failure → handler returns null → wrappers render nothing
  //     (no UI surface, no fake byline, no JSON-LD Person nodes)
  // CWV: saves one network roundtrip on cold cache vs sequential.
  //
  // Pricing is intentionally NOT in this Promise.all — it depends on
  // `reportDetail.cid` (ClusterId), which only exists after the summary
  // resolves. See MCR session-2 changelog (2026-04-25) for the structural
  // blocker; same constraint applies here. Do not parallelize pricing
  // without backend confirmation that it accepts a slug-based body.
  // ----------------------------------------------------------------------
  // OLD (preserved per memory rule "never delete old code"):
  //   const response = (await fetchPostProductReportSummary(body)) as { ... };
  let response, authorsEnvelope;
  try {
    [response, authorsEnvelope] = await Promise.all([
      fetchPostProductReportSummary(body) as Promise<{
        seoData: SeoMetaDeta;
        reportDetail: Record<string, unknown>;
      }>,
      fetchPCReportAuthors(slug),
    ]);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(`/cost-analysis/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  // Crash-hardening (2026-07-29): guard `!response` before destructuring
  // (see generateMetadata note above — defensive against a future null
  // contract from fetchPostProductReportSummary).
  if (!response) notFound();
  const { seoData, reportDetail } = response;

  if (!seoData || !reportDetail) {
    notFound();
  }

  // Editorial gate (user spec 2026-04-25): drop any author missing
  // `author_slug` OR `linkedin_url`. Filter applied ONCE here at the
  // data boundary so AuthorsSection + WrittenBySection both consume the
  // same already-filtered array — no duplicated filter logic in wrappers.
  // `null` (handler swallowed an error) and an empty post-filter array
  // both flow into the wrappers as "render nothing" — banner pill and
  // below-summary card both vanish, no fallback UI, no shift.
  const rawAuthors = (authorsEnvelope?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const pricingBody = {
    price_type: "PCR", //Pass "PCR" or "MRR"
    ClusterId: reportDetail.cid as string,
  };

  // Pricing + Latest-Developments first page, in parallel — both depend only
  // on the resolved `reportDetail` (cid / id). The news fetch is fully
  // fail-soft (resolves to [] on any error/non-200), so it can never reject
  // this Promise.all or break the page.
  const [pricingDetails, latestNews] = await Promise.all([
    fetchPostPricingDetails(pricingBody),
    fetchServerLatestNewsFirstPage("pcr-report", reportDetail.id as string, 4),
  ]);

  if (false) console.log(seoData, "seoData");
  const navTabsList = [
    {
      id: 1,
      label: "report summary",
      classNames: "rounded-ss-xl",
      href: `/cost-analysis/${slug}`,
    },
    {
      id: 2,
      label: "Request sample",
      classNames: "",
      href: `/cost-analysis/${slug}/requestsample`,
    },
  ];

  if (
    typeof response === "object" &&
    !("reportDetail" in response) &&
    !("seoData" in response)
  ) {
    notFound();
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/cost-analysis/${slug}`;
  const productName = (reportDetail.name as string) || slug;
  const country =
    (reportDetail.country as Record<string, string>)?.CountryName || "";

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Cost Analysis", url: "cost-analysis" },
    {
      name: seoData?.BreadCrumb || (reportDetail.breadcrumb as string) || slug,
      url: `${slug}`,
    },
  ]);

  // Author Module JSON-LD (2026-04-27 — PCR pass):
  //   Build standalone Person nodes for each FILTERED author (those that
  //   passed `hasPublicProfile` — guaranteed to have author_slug + linkedin_url).
  //   Each Person has a stable `@id` of `<base>/author/<slug>#person`.
  //   Empty array when `authors` is null/empty → safe to spread either way.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);

  // `@id` refs the Report schema's `author` field will point at. Google
  // resolves these against the Person nodes we'll spread into the @graph
  // below. Empty array → generateCostAnalysisReportSchema falls back to
  // its prior Organization author (backwards-compat).
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page. This
  // schema previously emitted no dateModified at all; it now does, but ONLY
  // once the backend ships this field (NOT yet on prod → key stays omitted).
  const jsonDateModified =
    ((reportDetail as Record<string, unknown>).jsonDateModified as string) || "";

  const reportSchema = generateCostAnalysisReportSchema({
    name: seoData?.MetaTitle || productName,
    description:
      seoData?.MetaDescription ||
      (reportDetail.shortDescription as string) ||
      "",
    url: pageUrl,
    productName,
    location: country,
    // Report create date — the API returns it verbatim on reportDetail.
    datePublished: (reportDetail.CreatedDate as string) || "",
    // Only emitted when jsonDateModified is present (see generator).
    dateModified: jsonDateModified,
    // Pass real-author refs through; falls back to Organization author
    // inside the generator when the array is empty.
    authorRefs,
  });

  const productSchema = generateCostAnalysisProductSchema({
    name: seoData?.MetaTitle || productName,
    description:
      seoData?.MetaDescription ||
      (reportDetail.shortDescription as string) ||
      "",
    url: pageUrl,
    price:
      Array.isArray(pricingDetails) && pricingDetails[0]?.ClusterPrice
        ? String(pricingDetails[0].ClusterPrice)
        : "",
    // Crash-hardening (2026-07-29): optional-chain `.CategoryName`. This fires
    // even on a SUCCESSFUL fetch — if the report's `category_data` node is
    // missing/null, `.CategoryName` on undefined threw a 500 mid-render (the
    // `!seoData || !reportDetail` gate doesn't help: reportDetail is a truthy
    // object, only its `category` field is absent). The sibling `country` read
    // above is already `?.`-guarded; this was the only nested read that wasn't.
    // The schema builder omits the key when category is undefined.
    category: (reportDetail.category as Record<string, string>)
      ?.CategoryName as string,
  });

  // FAQPage — same `report_faqs` data the visible <ProductFaqs/> renders; null
  // when the report has no FAQs, so it's spread into the @graph conditionally.
  const faqSchema = generateFaqSchema(
    reportDetail.reportFaqs as API_ProductFaqs[] | null | undefined
  );

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          // OLD (preserved per memory rule "never delete old code"):
          //   @graph without Person nodes.
          // "@graph": [breadcrumbSchema, reportSchema, productSchema],
          // Author Module: spread the Person nodes into @graph so crawlers
          // resolve the `@id` refs that reportSchema.author points at.
          // Empty `authorPersonSchemas` (no qualifying authors) → spread
          // is a no-op and @graph reduces to the prior 3-element shape.
          "@graph": [
            breadcrumbSchema,
            reportSchema,
            productSchema,
            ...authorPersonSchemas,
            // FAQPage — omitted entirely when the report has no FAQs.
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
      <div className="space-y-[50px] bg-gray-1 mb-[50px]">
        {/* Author Module — pass `authors` to Banner so the dark byline pill
            (WrittenBySection) can render in the banner header, mirroring
            the MCR placement. Banner short-circuits to the legacy layout
            when authors is null/empty. */}
        {/* 2026-05-11: pass `slug` so the new "Request Sample" CTA in
            the banner can route to `/cost-analysis/<slug>/requestsample`
            — same target as navTabsList[1] below and the PCR card lists. */}
        {/* 2026-08-25 — the banner's "Request Sample" pill now OPENS the
            request-sample popup instead of navigating to the `requestsample`
            tab (user spec: banner CTAs only). The provider is a client
            component wrapping a SERVER child — legal, and context still reaches
            the pill because context resolves where an element is RENDERED.
            `apiEndPoint`/`ReportId`/`resourceCategory` mirror what the PCR
            REPORT request-sample page form submits (see
            report-sample/RequestSample.tsx: "pcrreport", ReportId =
            reportDetail.id, resourceCategory "PCR Report").
            OLD (preserved per repo rule "never delete old code") — <Banner/>
            was rendered directly, with no wrapper. */}
        <BannerSamplePopupProvider
          // `shortName` is the banner's own H1, so the popup header repeats the
          // heading the user just clicked under.
          productName={(reportDetail.shortName as string) || ""}
          apiEndPoint="pcrreport"
          ReportId={String(reportDetail.id ?? "")}
          resourceCategory="PCR Report"
          // Freshworks identity copied VERBATIM from this page's own
          // request-sample form (report-sample/RequestSample.tsx →
          // additionalData). NOTE the `resourceName` split: that form sends
          // `report?.name` (the full report name) while the banner heading —
          // and therefore `productName` above — uses `shortName`, so
          // cf_report_name is passed separately to keep the CRM value identical.
          resourceName={(reportDetail.name as string) || ""}
          formId="pcr-report-request-sample-form"
          queryType="Request Sample - Production Cost Report"
        >
          <Banner
            reportDetail={reportDetail}
            pricingDetails={pricingDetails}
            authors={authors}
            slug={slug}
          />
        </BannerSamplePopupProvider>
        <ReportOverview
          tabs={navTabsList}
          report={reportDetail}
          pricingDetails={pricingDetails}
          slug={slug}
          // SSR "Latest Developments" first page (owner_type="pcr-report").
          // Already []-gated → the sidebar card self-hides on no-data/error.
          latestNews={latestNews}
        >
          {children}
        </ReportOverview>
        {/*
          Shared FAQ accordion — sits directly below the Report Overview
          and above the legacy ReportFAQ section (user spec). Data:
          report/pcr/report-summary `report_faqs` (empty until backend
          fills it → renders null, no shell/CLS). Heading matches the
          /reports/[slug] (MCR) treatment: no band bg, left-aligned,
          sized to this page's section-heading convention
          (stn-h3 / font-normal! / text-purple-1, same as the legacy
          ReportFAQ <h2>→<h3> rewrite); headingBandClassName carries
          stn-pad-x so the heading lines up with the accordion cards.
        */}
        <div className="mb-0">
          <ProductFaqs
            faqs={reportDetail.reportFaqs as API_ProductFaqs[] | null}
            headingBgClassName=""
            headingAlign="left"
            headingTextClassName="stn-h3 font-normal! text-purple-1 main-lora"
            headingBandClassName="stn-pad-x pb-0"
          />
        </div>
        <>
          <ReportFAQ productName={productName} className="py-[50px]" />
        </>
        {/* Author Module — below-report author card. User spec 2026-04-27:
            sits BETWEEN the report content (Banner / ReportOverview /
            ReportFAQ) and the bottom PricingDetails section so it visually
            closes the report-content block and introduces the pricing
            block. Renders nothing when `authors` is null / empty so the
            `stn-pad-x` wrapper doesn't appear as an orphan section.
            Not tab-gated (PricingDetails / ReportFAQ also render on both
            tabs at the layout level — staying consistent with that). */}
        {authors && authors.length > 0 && (
          <>
            <AuthorsSection className="stn-pad-x bg-white mb-0 pb-0!" authors={authors} />
          </>
        )}
        <PricingDetails
          reportId={reportDetail.id as string}
          pricingDetails={pricingDetails}
          className={"bg-white mb-0 py-[50px]"} //md:mx-[-20px]
        />
        <ReportUseCases className="mb-0 xl:pb-[80px]" />
        <OrderReport />
      </div>
    </>
  );
}
