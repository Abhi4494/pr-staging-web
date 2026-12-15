// Localized price-trend product detail page.
// Mirrors src/app/(site)/(public)/resource-center/[slug]/page.tsx but:
//   1. Reads `lang_code` from params and validates via normalizeLangCode.
//   2. Passes `langCode` as the 3rd arg to fetchPostServerPriceTrendsProductDetail
//      so the API returns translated content + `language_versions` + `static_words`.
//   3. Builds the canonical URL and hreflang alternates from the response rather
//      than using seoData.CanonicalUrl verbatim.
//
// NOTE (2026-06-10): PriceTrendDetailContainer does not yet accept
// `staticWords` — those props will be threaded in a follow-up pass once the
// component is updated to consume localized UI strings.
import { localizeMonths } from "@/lib/rc/tr";
import { TestimonialApiData } from "@/components/ui/sections/homepage/TestimonialCarousel";
import { ClientLogos } from "@/components/ui/sections/pcr/OurClientsPcr";
import PriceTrendDetailContainer from "@/components/ui/sections/price-trend-products/PriceTrendDetailPageContainer";
import {
  fetchClientLogos,
  fetchCounterValues,
  fetchTestimonials,
} from "@/lib/common/api";
import {
  // fetchPostServerPriceTrendsProductDetail, // 2026-12-01: replaced by the shared getRcDetail(slug, langCode)
  // "Latest Developments" is EN-ONLY (2026-07-24) — removed from localized RD
  // pages so the news endpoint is never called here. OLD import kept per repo
  // rule "never delete old code":
  //   fetchServerLatestNewsFirstPage,
} from "@/lib/price-trends/api.sever";
import {
  normalizeLangCode,
  pathForPriceTrendProduct,
  buildHreflangAlternates,
  asStaticWords,
} from "@/lib/price-trends/lang";
import type { LanguageVersion } from "@/lib/localization/types";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";
// Design switch (2026-12-01): same is_ui_b rule as the EN page (src/lib/rc/resolveDesign.ts).
import { getRcDetail } from "@/lib/rc/detail";
import { resolveDesign } from "@/lib/rc/resolveDesign";
import Rc6DPage from "@/components/rc6/dynamic/Rc6DPage";
import Rc6DShell from "@/components/rc6/dynamic/Rc6DShell";
import { API_COUNTER_TYPE } from "@/types";
import { containsString, seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React from "react";
import { cache } from "react";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generatePriceTrendArticleSchema } from "@/lib/seo-data/priceTrendArticleSchema";
import { generatePriceTrendDatasetSchema } from "@/lib/seo-data/priceTrendDatasetSchema";
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import { API_ProductFaqs } from "@/interfaces";
import {
  Author,
  fetchPriceTrendProductAuthors,
  hasPublicProfile,
} from "@/lib/author/api";
// Author Module JSON-LD (2026-06-17): same wiring as the EN resource-center
// page — build standalone Person nodes for each filtered author so the Article
// schema's `author` can reference them by `@id`. The author profile URL stays
// the EN `/author/<slug>` (no lang prefix), so the Person resolves to one
// consistent entity across EN + every localized page — matching the other
// three localized RD layouts (reports / cost-analysis / production-cost-report-store).
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";

type LocalizedParams = Promise<{ lang_code: string; slug: string }>;

// ISR (2026-07-10 — Phase 4 localized-twin batch). Mirrors the EN
// resource-center/[slug]/page.tsx ISR config (config lives on the page — this
// segment has no layout.tsx). This localized route rendered fully DYNAMICALLY
// (no revalidate + no generateStaticParams → no cached copy, every request
// re-renders). `revalidate = 300` renders each (lang, slug) once, caches 5 min,
// serves from cache with near-zero TTFB (matches EN + homepage).
// CRASH-PREFLIGHT: data via axios (getLocalizedPriceTrendDetail + the
// Promise.allSettled side fetches, langCode arg) behind normalizeLangCode +
// notFound() guards; no headers()/cookies()/getRootUrl() in any render path — so
// the cacheable render carries no DYNAMIC_SERVER_USAGE risk. Reversible.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT without generateStaticParams.
// Returning `[]` prerenders ZERO (lang, slug) combos at build (nothing to
// enumerate — these twins currently 404 pending backend translations) while
// flipping the segment into ISR mode: `dynamicParams` defaults to true, so the
// first hit for any lang/slug renders on-demand AND caches for `revalidate`
// seconds. The empty tuple covers the [lang_code] param above too. Mirrors the
// EN route's `() => []`.
export async function generateStaticParams() {
  return [];
}

// cache() deduplicates the fetch between generateMetadata and the page
// component within the same SSR pass. Key = (slug, langCode).
const getLocalizedPriceTrendDetail = cache(
  async (slug: string, langCode: PriceTrendsLangCode) => {
    // 2026-12-01: shared cached getter so Rc6DPage (is_ui_b = 1) reuses this exact fetch.
    // Old: fetchPostServerPriceTrendsProductDetail({ url: slug }, undefined, langCode)
    const response = await getRcDetail(slug, langCode);
    if (typeof response !== "object" || response?.statusCode !== 200) {
      return null;
    }
    return response.data;
  },
);

export async function generateMetadata({
  params,
}: {
  params: LocalizedParams;
}) {
  const { lang_code, slug } = await params;
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) return;

  let data;
  try {
    data = await getLocalizedPriceTrendDetail(slug, langCode);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!data || !containsString(slug, "-price-trends")) {
    return {
      title: "Page Not Found",
      description: "Page Not Found",
      alternates: { canonical: "/pagenotfound" },
      keywords: "Page Not Found",
      robots: { index: false, follow: false },
      other: { "meta-tags": null, breadcrumb: "Page Not Found" },
    };
  }

  const { price_trend_seo_data: seoData, language_versions } = data;
  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
    };

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const localizedCanonical = `${baseUrl}${pathForPriceTrendProduct(slug, langCode)}`;
  const hreflangLanguages = buildHreflangAlternates(
    language_versions as LanguageVersion[] | undefined,
    baseUrl,
  );

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: localizedCanonical,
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
      url: localizedCanonical,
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

const LocalizedPriceTrendProduct = async ({
  params,
}: {
  params: LocalizedParams;
}) => {
  const { lang_code, slug } = await params;

  const langCode = normalizeLangCode(lang_code);
  if (!langCode) notFound();

  const isSlugValid = containsString(slug, "-price-trends");
  if (!isSlugValid) notFound();

  const detailPromise = getLocalizedPriceTrendDetail(slug, langCode);
  const sidePromises = Promise.allSettled([
    fetchTestimonials(),
    fetchClientLogos(),
    fetchCounterValues(),
    fetchPriceTrendProductAuthors(slug),
  ]);

  let data;
  try {
    data = await detailPromise;
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(pathForPriceTrendProduct(slug, langCode));
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }
  if (!data) notFound();

  // "Latest Developments" is EN-ONLY (2026-07-24). The localized RD pages no
  // longer fetch the news endpoint — see the static [] `latestNews` below.
  // OLD (preserved per repo rule):
  //   const newsPromise = fetchServerLatestNewsFirstPage(
  //     "price-trend-product",
  //     data.ProductID,
  //     4,
  //   ).catch(() => []);
  //
  //   const [sideResults, newsRespRaw] = await Promise.all([
  //     sidePromises,
  //     newsPromise,
  //   ]);
  const sideResults = await sidePromises;

  const testimonialResp =
    sideResults[0].status === "fulfilled" ? sideResults[0].value : null;
  const clientResp =
    sideResults[1].status === "fulfilled" ? sideResults[1].value : null;
  const counterValuesResp =
    sideResults[2].status === "fulfilled" ? sideResults[2].value : null;
  const authorResp =
    sideResults[3].status === "fulfilled" ? sideResults[3].value : null;

  const rawAuthors = (authorResp?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const {
    ProductID: id,
    CategoryID: industryId,
    Name: name,
    Heading: heading,
    Url: url,
    AnalyticsDescription: analyticsDescription,
    // `pt_table_data` (2026-07-24 redesign): new API param (regional-overview /
    // price-table block split out of the old single description). Localized
    // content — rendered on this route too (NOT EN-gated; only the inline
    // Latest Development block is EN-only). Threaded through the container to
    // PriceCarousel, which renders it above the description. Null → skipped.
    pt_table_data: ptTableData,
    OtherDescription: otherDescription,
    category,
    price_trend_product_detail: priceTrendProductDetail,
    historical_price_trend: historicalPriceTrend,
    article_list: articleList,
    pcr_report_list: pcrReportList,
    mrr_report_list: mcrreportList,
    product_faqs: productFaqs,
    price_trend_seo_data: seoData,
    ModifiedDate: modifiedDate,
    // language_versions and static_words: extracted for hreflang / future
    // staticWords threading into PriceTrendDetailContainer once the
    // component is updated to accept the prop.
    // language_versions,
    static_words,
  } = data;

  const staticWords = asStaticWords(static_words);

  const pageData = {
    id,
    industryId,
    productName: name,
    url,
    heading,
    analyticsDescription,
    // New `pt_table_data` param (2026-07-24) → container → PriceCarousel.
    ptTableData,
    otherDescription,
    category,
    priceTrendProductDetail,
    historicalPriceTrend,
    pcrReportList,
    mcrreportList,
    articleList,
    productFaqs,
    seoData,
    modifiedDate: localizeMonths(staticWords, modifiedDate), // 2026-12-03: translated month (display only); Old: modifiedDate,
  };

  // Crash-hardening (2026-07-29): require an actual array before handing the
  // value to the client carousel (mirrors the EN resource-center twin).
  const testimonials: TestimonialApiData[] =
    testimonialResp?.statusCode === 200 && Array.isArray(testimonialResp?.data)
      ? testimonialResp.data
      : [];

  // Crash-hardening (2026-07-29): `data?.length > 0` passes for any value with
  // a numeric length (e.g. a string) → client `.map` crash. Require an array.
  const clientLogos: ClientLogos[] =
    typeof clientResp !== "string" &&
    clientResp?.statusCode === 200 &&
    Array.isArray(clientResp?.data) &&
    clientResp.data.length > 0
      ? clientResp.data
      : [];

  const counterValues =
    typeof counterValuesResp !== "string" &&
    counterValuesResp?.statusCode === 200 &&
    counterValuesResp?.data
      ? counterValuesResp.data
      : {};

  // EN-ONLY card (2026-07-24): static empty list so PriceTrendDetailContainer's
  // `latestNews.length > 0` gate renders nothing on localized routes.
  // OLD (preserved per repo rule):
  //   const latestNews: Array<Record<string, string | null>> = Array.isArray(
  //     newsRespRaw,
  //   )
  //     ? (newsRespRaw as unknown as Array<Record<string, string | null>>)
  //     : [];
  const latestNews: Array<Record<string, string | null>> = [];

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}${pathForPriceTrendProduct(slug, langCode)}`;
  const productName = name || slug;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Resource Center", url: "resource-center" },
    { name: seoData?.BreadCrumb || productName, url: `${slug}` },
  ]);

  const regions: string[] = Array.isArray(
    (priceTrendProductDetail as Record<string, unknown>)?.country_region,
  )
    ? // Crash-hardening (2026-07-29): optional-chain the element and drop
      // empties — a `country_region: [null]` element made `r.key` throw a 500.
      (
        (priceTrendProductDetail as Record<string, unknown>)
          .country_region as Record<string, string>[]
      )
        .map((r) => r?.key)
        .filter((k): k is string => Boolean(k))
    : [];

  // Author Module JSON-LD (2026-06-17): Person nodes + @id refs from the
  // already-filtered authors. Empty array when null/empty → safe to map/spread.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page.
  // Unifies this page with the other RD pages onto one canonical field. NOT yet
  // returned by prod (backend ships it later); when absent the schema omits
  // dateModified.
  const jsonDateModified =
    ((data as Record<string, unknown>).jsonDateModified as string) || "";

  const articleSchema = generatePriceTrendArticleSchema({
    headline:
      seoData?.MetaTitle ||
      `${productName} ${heading || "Price Trend and Forecast"}`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    datePublished: data.CreatedDate || "",
    // OLD (correctly used the real ModifiedDate, but now unified onto the
    // dedicated jsonDateModified field; preserved per repo rule):
    //   dateModified: data.ModifiedDate || "",
    dateModified: jsonDateModified,
    // Person `@id` refs → Article `author` becomes a reference array instead of
    // the default Organization. Empty → Organization fallback in the generator.
    authorRefs,
  });

  const datasetSchema = generatePriceTrendDatasetSchema({
    name: `${productName} Price Trend Data`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    // Crash-hardening (2026-07-29): only `.split` when MetaKeywords is a string
    // (a non-string would be "not a function" → 500). Mirrors the EN twin.
    keywords:
      typeof seoData?.MetaKeywords === "string"
        ? seoData.MetaKeywords.split(",").map((k: string) => k.trim())
        : [],
    spatialCoverage: regions.length > 0 ? regions : undefined,
    variableMeasured: `${productName} Price`,
  });

  const faqSchema = generateFaqSchema(
    productFaqs as API_ProductFaqs[] | null | undefined,
  );

  const jsonLdNode = (
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            articleSchema,
            datasetSchema,
            // Author Module (2026-06-17): Person nodes the Article's author
            // @id refs resolve against. Empty → spread is a no-op.
            ...authorPersonSchemas,
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
  );

  // is_ui_b = 1 -> v6 design in this language (2026-12-01); else the old layout below, untouched. Same JSON-LD + metadata for both.
  if (resolveDesign(data) === "new") {
    return (
      <>
        {jsonLdNode}
        <Rc6DShell>
          <Rc6DPage slug={slug} liveRoutes langCode={langCode} />
        </Rc6DShell>
      </>
    );
  }

  return (
    <>
      {jsonLdNode}
      <div>
        <PriceTrendDetailContainer
          {...pageData}
          testimonials={testimonials}
          clientLogos={clientLogos}
          counterValues={counterValues as API_COUNTER_TYPE}
          latestNews={latestNews}
          authors={authors}
          staticWords={staticWords}
          // Localized route: pass the normalized lang code so the page's CTAs
          // (Banner / PriceCarousel / ProcurementBasement) deep-link to the
          // /{lang}/resource-center/{slug}/pricerequest path instead of the EN
          // one. (EN page omits this → CTAs stay un-prefixed.)
          langCode={langCode}
          // Server "now" (2026-07-17): see EN resource-center page note. Frozen
          // epoch-ms for HistoricalPriceTrend's rolling-window default slice —
          // stable across SSR/hydration (no un-gated CLS). Refreshed per ISR
          // revalidate (300s).
          nowTs={Date.now()}
        />
      </div>
    </>
  );
};

export default LocalizedPriceTrendProduct;
