// Localized PCR-PRODUCT detail layout.
// Internal route: language_pages/[lang_code]/production-cost-report-store/[slug]
// Public URL (via next.config rewrite): /{lang}/production-cost-report-store/{slug}
//
// Mirrors the EN layout at
//   src/app/(site)/(public)/production-cost-report-store/[slug]/layout.tsx
// but:
//   1. Reads `lang_code` from params and validates via normalizeLangCode.
//   2. Passes `langCode` as the 3rd arg to fetchPostProductsDetail so the API
//      returns translated content + `language_versions` + `static_words`.
//   3. Builds the canonical URL + hreflang alternates from the response (not
//      seoData.CanonicalUrl verbatim).
//   4. Threads `staticWords` + the lang-prefixed `requestSampleHref` through
//      LayoutPropsProvider so the SHARED <PCRPageContainer/> tree localizes its
//      chrome (banner byline, request-sample CTAs, pricing card, order-report,
//      FAQ heading, latest-developments labels). EN layout sets neither → that
//      tree stays byte-identical on the English route.
//
// The lang-conversion API is live for products that have a translated payload
// (probe 2026-06-10: slug "ammonia" returns ES content). Products without a
// translation simply return null language_versions/static_words → hreflang +
// staticWords resolve to undefined and the page renders the (English) base
// content under the /{lang}/ URL — no crash, no blank screen.
import PCRPageContainer from "@/components/ui/sections/preseability-report/PCRPageContainer";
// New (v6) design on the localized tree too (2026-12-22): same switch as the EN layout (resolvePcrDesign: API `is_pcr_ui_b`, env fallback, kill switch).
// "Explore Other Production Cost Reports" is deliberately NOT rendered here (user spec): `related` is not passed.
import Pcr6Container from "@/components/pcr6/Pcr6Container";
import Pcr6Shell from "@/components/pcr6/Pcr6Shell";
import { resolvePcrDesign } from "@/lib/pcr/resolveDesign";
import { fetchWhyStats } from "@/lib/common/whyStats";
import { fetchPostProductsDetail } from "@/lib/pcr/api";
import {
  normalizeLangCode,
  pathForProductionCostReport,
  buildProductHreflangAlternates,
  asStaticWords,
} from "@/lib/pcr/lang";
import type { LanguageVersion } from "@/lib/localization/types";
// "Latest Developments" card is EN-ONLY (2026-07-24) — removed from every
// localized RD page so the news endpoint is never called on /{lang}/ routes.
// OLD (preserved per repo rule "never delete old code"):
//   // "Latest Developments" card (owner_type="pcr-product", limit 4) SSR first page
//   // — same fetch + threading as the EN layout.
//   import { fetchServerLatestNewsFirstPage } from "@/lib/price-trends/api.sever";
import { LayoutPropsProvider } from "@/providers/LayoutPropsProvider";
import { SeoMetaDeta } from "@/types";
import { seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import { notFound } from "next/navigation";
import React, { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import type { API_ProductFaqs } from "@/interfaces";
import { generatePCRReportSchema } from "@/lib/seo-data/pcrReportSchema";
import { generatePCRProductSchema } from "@/lib/seo-data/pcrProductSchema";
// Author Module wiring (PCR PRODUCT pass) — identical to the EN layout.
import {
  fetchPCRProductAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";

// ISR (2026-07-10 — Phase 4 localized-twin batch). Mirrors the EN
// production-cost-report-store/[slug]/layout.tsx ISR config. This localized
// route rendered fully DYNAMICALLY (no revalidate + no generateStaticParams →
// no cached copy, every request re-renders). `revalidate = 300` renders each
// (lang, slug) once, caches 5 min, serves from cache with near-zero TTFB
// (matches EN + homepage). The nested request-sample child segment inherits
// this segment's gSP (static child, no own param). CRASH-PREFLIGHT: data via
// axios (getLocalizedProductsDetailCached / fetchPCRProductAuthors /
// fetchServerLatestNewsFirstPage, langCode arg) behind normalizeLangCode +
// notFound() guards; no headers()/cookies()/getRootUrl() in any render path
// (incl. the request-sample child, which uses env baseUrl not getRootUrl) — so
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

type LocalizedParams = Promise<{ lang_code: string; slug: string }>;

// cache() deduplicates the fetch between generateMetadata and the layout within
// the same SSR pass. Key = (slug, langCode). Normalizes a null/non-object
// response to null so callers can do a single truthy check.
const getLocalizedProductsDetailCached = cache(
  async (slug: string, langCode: ReturnType<typeof normalizeLangCode>) => {
    try {
      if (!langCode) return null;
      const resp = await fetchPostProductsDetail({ url: slug }, undefined, langCode);
      if (!resp || typeof resp !== "object") return null;
      return resp;
    } catch (err) {
      console.error("localized fetchPostProductsDetail failed:", err);
      // OLD (preserved per memory rule): return null;
      // fetchPostProductsDetail now throws (rather than returning null) when
      // the failure is transient (no response / 5xx), so the caller can fall
      // through to error.tsx instead of a hard notFound(). Re-throw here
      // instead of re-collapsing it to null a second time at this local
      // cache() wrapper — same fix as the EN layout's getPostProductsDetailCached.
      throw err;
    }
  },
);

export async function generateMetadata({ params }: { params: LocalizedParams }) {
  const { lang_code, slug } = await params;
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) return;

  let resp;
  try {
    resp = (await getLocalizedProductsDetailCached(slug, langCode)) as {
      seoData: SeoMetaDeta;
      languageVersions?: LanguageVersion[] | null;
    } | null;
  } catch {
    // Transient failure: fallback metadata. The layout body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!resp) return;

  const { seoData } = resp;

  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
    };

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const localizedCanonical = `${baseUrl}${pathForProductionCostReport(slug, langCode)}`;
  const hreflangLanguages = buildProductHreflangAlternates(
    resp.languageVersions as LanguageVersion[] | undefined,
    baseUrl,
  );

  return {
    title: seoData.MetaTitle || "Procurement Resource",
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

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocalizedParams;
}) {
  const { lang_code, slug } = await params;

  const langCode = normalizeLangCode(lang_code);
  if (!langCode) notFound();

  // Parallel fetch: product detail (localized) + authors. Both depend on
  // `slug`/`langCode` only — mirrors the EN layout's Promise.all.
  //   - product-detail failure → notFound() below (page must die)
  //   - authors failure → handler returns null → wrappers render nothing
  let resp, authorsEnvelope;
  try {
    [resp, authorsEnvelope] = await Promise.all([
      getLocalizedProductsDetailCached(slug, langCode),
      fetchPCRProductAuthors(slug),
    ]);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(pathForProductionCostReport(slug, langCode));
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (!resp) notFound();

  // Editorial gate (drop authors missing author_slug OR linkedin_url) — applied
  // once at the data boundary so banner byline + below-content card share the
  // same filtered array.
  const rawAuthors = (authorsEnvelope?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const typedResp = resp as Record<string, unknown>;
  const seoData = typedResp.seoData as SeoMetaDeta | undefined;
  const productName = (typedResp.name as string) || slug;

  // Localized UI strings (API `static_words`). null on untranslated products →
  // asStaticWords returns undefined → the shared tree falls back to English.
  const staticWords = asStaticWords(typedResp.staticWords);
  const whyStats = resolvePcrDesign(resp, slug) === "new" ? await fetchWhyStats() : undefined; // "Why Procurement Resource" counters (v6 only)

  // Lang-prefixed request-sample deep-link, threaded to the shared tree so the
  // banner CTA + ExtLinks point at /{lang}/production-cost-report-store/{slug}
  // /request-sample.
  const requestSampleHref = pathForProductionCostReport(
    slug,
    langCode,
    "request-sample",
  );

  // "Latest Developments" is EN-ONLY (2026-07-24). The localized RD pages no
  // longer fetch the news endpoint at all — `latestNews` is a static [] so
  // ProductOverview's `latestNews.length > 0` gate renders nothing (card gone).
  // OLD (preserved per repo rule):
  //   // SSR "Latest Developments" first page (owner_type="pcr-product"). Fail-soft
  //   // to [] inside the helper.
  //   const latestNews = await fetchServerLatestNewsFirstPage(
  //     "pcr-product",
  //     typedResp.id as string,
  //     4,
  //   );
  const latestNews: never[] = [];

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}${pathForProductionCostReport(slug, langCode)}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    {
      name: "Production Cost Report Store",
      url: "production-cost-report-store",
    },
    { name: seoData?.BreadCrumb || productName, url: `${slug}` },
  ]);

  const pricingDetails = typedResp.pricingDetails as
    | Record<string, unknown>[]
    | undefined;
  // Crash-hardening (2026-07-29): gate on `pricingDetails[0]?.ClusterPrice`
  // (not `.length > 0`) so a `price_section: [null]` payload can't 500 the
  // render. Mirrors the EN production-cost-report-store twin.
  const firstPrice =
    Array.isArray(pricingDetails) && pricingDetails[0]?.ClusterPrice
      ? String(pricingDetails[0].ClusterPrice)
      : undefined;

  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page. NOT
  // yet returned by prod (backend ships it later); when absent the schema omits
  // dateModified.
  const jsonDateModified = (typedResp.jsonDateModified as string) || "";

  const reportSchema = generatePCRReportSchema({
    name: seoData?.MetaTitle || `${productName} Production Cost Analysis Report`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    productName,
    image: `${baseUrl}/banner-right-img-v2.webp`,
    datePublished: (typedResp.CreatedDate as string) || "",
    // OLD (bug — used the CREATE date as dateModified; preserved per repo rule):
    //   dateModified: (typedResp.CreatedDate as string) || "",
    dateModified: jsonDateModified,
    authorRefs,
  });

  const productSchema = generatePCRProductSchema({
    name: seoData?.MetaTitle || `${productName} Production Cost Analysis Report`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    image: `${baseUrl}/banner-right-img-v2.webp`,
    slug,
    category: (typedResp.category as Record<string, string>)?.CategoryName as
      | string
      | string[]
      | undefined,
    ...(firstPrice && firstPrice !== "Infinity" ? { price: firstPrice } : {}),
  });

  const faqSchema = generateFaqSchema(
    typedResp.productFaqs as API_ProductFaqs[] | null | undefined,
  );

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            reportSchema,
            productSchema,
            ...authorPersonSchemas,
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
      <LayoutPropsProvider
        value={{
          productDetails: resp as Record<string, unknown>,
          latestNews,
          authors,
          // Localized chrome — read by PCRPageContainer (+ the localized
          // page.tsx) via useLayoutProp. EN layout omits both → undefined →
          // English literals / EN hrefs.
          staticWords,
          requestSampleHref,
        }}
      >
        {resolvePcrDesign(resp, slug) === "new" ? (
          <Pcr6Shell>
            <Pcr6Container
              id={String(typedResp.id ?? "")}
              slug={slug}
              productName={productName}
              titleSuffix={(typedResp.titleSuffix as string) || ""}
              breadcrumb={seoData?.BreadCrumb || productName}
              overviewHtml={(typedResp.productOverview as string) || null}
              tableHtml={(typedResp.reportDetails as string) || null}
              keyQuestionHtml={(typedResp.keyQuestions as string) || null}
              reportList={typedResp.reportList as Record<string, unknown>[] | undefined}
              pricingData={typedResp.pricingDetails as never}
              authors={authors}
              faqs={typedResp.productFaqs as API_ProductFaqs[] | undefined}
              lastUpdated={(typedResp.lastUpdated as string) || null}
              staticWords={staticWords}
              whyStats={whyStats}
            >
              {children}
            </Pcr6Container>
          </Pcr6Shell>
        ) : (
          <PCRPageContainer slug={slug}>{children}</PCRPageContainer>
        )}
      </LayoutPropsProvider>
    </>
  );
}
