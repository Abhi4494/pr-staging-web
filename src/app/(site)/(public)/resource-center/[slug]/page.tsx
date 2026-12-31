import { TestimonialApiData } from "@/components/ui/sections/homepage/TestimonialCarousel";
import { localizeMonths } from "@/lib/rc/tr";
import { ClientLogos } from "@/components/ui/sections/pcr/OurClientsPcr";
import PriceTrendDetailContainer from "@/components/ui/sections/price-trend-products/PriceTrendDetailPageContainer";
// LCP fix (2026-06-26 — Lever B): the banner heading (H1 = LCP element) is now
// a standalone SERVER component. Rendered here and passed as the container's
// `banner` prop so the LCP <h1> is zero-JS RSC HTML, decoupled from the client
// container's hydration. See PriceTrendBanner.tsx + the trace at
// dummy/psi-reports/rc-localhost-lcp-trace-2026-06-26.json.
import PriceTrendBanner from "@/components/ui/sections/price-trend-products/PriceTrendBanner";
import {
  fetchClientLogos,
  fetchCounterValues,
  fetchTestimonials,
} from "@/lib/common/api";
import {
  // 2026-11-27: fetchPostServerPriceTrendsProductDetail is now called inside the shared getRcDetail (src/lib/rc/detail.ts).
  // "Latest Developments" card (2026-05-28; repointed to the unified
  // owner-typed endpoint 2026-06-01): server-side first-page fetch for the
  // right-column news list. Lives in the same server-API module as the detail
  // call so they share the `cache()` boundary. Returns the items array already
  // gated to [] on error/no-data. See api.sever.ts for the endpoint contract.
  fetchServerLatestNewsFirstPage,
} from "@/lib/price-trends/api.sever";
import { API_COUNTER_TYPE, UrlParams } from "@/types";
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
// import { generatePriceTrendProductSchema } from "@/lib/seo-data/priceTrendProductSchema";
import { generatePriceTrendArticleSchema } from "@/lib/seo-data/priceTrendArticleSchema";
import { generatePriceTrendDatasetSchema } from "@/lib/seo-data/priceTrendDatasetSchema";
// FAQPage JSON-LD (2026-06-01) — built from the same `product_faqs` array the
// visible <ProductFaqs/> accordion renders, so the schema matches on-page
// content (Google requirement). See generateFaqSchema for the HTML-strip +
// empty-guard rationale.
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import { API_ProductFaqs } from "@/interfaces";
import {
  Author,
  fetchPriceTrendProductAuthors,
  hasPublicProfile,
} from "@/lib/author/api";
// Author Module JSON-LD (2026-06-17): build standalone Person nodes for each
// filtered author so the Article schema's `author` field can reference them by
// `@id` — same pattern already live on the MCR (/reports), PCR report
// (/cost-analysis) and PCR product (/production-cost-report-store) RD pages.
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";
// Hreflang alternates (2026-06-10): EN page advertises reciprocal links to
// all translated versions shipped in `language_versions[]` from the API.
// Canonical stays as seoData.CanonicalUrl (API-authoritative for EN).
import {
  buildHreflangAlternates,
} from "@/lib/price-trends/lang";
import type { LanguageVersion } from "@/lib/localization/types";
import { asStaticWords } from "@/lib/mcr/lang";
// Old/new design switch (2026-11-27) — see dummy/docs/RC_DESIGN_SWITCH.md.
import { getRcDetail } from "@/lib/rc/detail";
import { resolveDesign } from "@/lib/rc/resolveDesign";
import Rc6DPage from "@/components/rc6/dynamic/Rc6DPage";
// CSS: Rc6DShell imports rc6d.css normally (variant B) -> old pages also download it (small, measured). Fallback = commit 70a219fb (<link> variant).
import Rc6DShell from "@/components/rc6/dynamic/Rc6DShell";

// export const dynamic = "force-dynamic";
// export const revalidate = 0;

// ISR (2026-06-22 — LCP roadmap, foundation fix for the #1-traffic CrUX page).
//
// WHY: this route previously had NO `revalidate` export and NO
// `generateStaticParams`. Every data fetch below uses axios
// (`fetchPostServerPriceTrendsProductDetail`, testimonials, client logos,
// counters, authors, latest-news), and axios is invisible to Next's Data
// Cache — so on a dynamic `[slug]` segment with no `revalidate`, Next renders
// this page on EVERY request (uncached SSR). Prod confirmed this: the response
// carried `Cache-Control: private, no-cache, no-store` with no `x-vercel-cache`
// header at all.
//
// IMPACT: PSI field (CrUX, mobile) on /resource-center/crude-oil-price-trends
// measured TTFB = 1,687 ms — 58% of the failing LCP (2,922 ms; bar 2,500 ms).
// The mobile LCP element is the H1 TEXT (not an image), and field LCP ≈ FCP,
// so LCP is gated almost entirely by how fast the first byte arrives. Making
// the route ISR lets Next render each slug once, cache the HTML/RSC payload at
// the edge for `revalidate` seconds, and serve subsequent hits from CDN cache
// with near-zero TTFB. axios fetches then run only on background regeneration,
// not per request. Expected field LCP ~2,922 ms → comfortably < 2,500 ms.
//
// TRADEOFF: content can be up to `revalidate` seconds stale. 300 s matches the
// homepage (which already uses revalidate = 300). On-demand cache-bust on
// admin-save is the deferred follow-up that later makes edits instant again
// (see project_rd_ondemand_revalidation_deferred). Fully reversible — delete
// this line to return to dynamic SSR.
export const revalidate = 300;

// ISR ELIGIBILITY (2026-06-22 — diagnostic fix for the dead `revalidate` above).
//
// `revalidate = 300` on its own does NOTHING on a DYNAMIC `[slug]` segment:
// verified via a clean local prod build + `next start` that this route still
// served `Cache-Control: private, no-cache, no-store` with no `x-nextjs-cache`
// header (fully dynamic), while the static listing `/resource-center` and the
// homepage correctly served `s-maxage` + `x-nextjs-cache: HIT` on the SAME
// build. The build route table also showed this route as `ƒ (Dynamic)` with a
// BLANK Revalidate column — proof `revalidate` was being ignored.
//
// In Next 15 a parametric route only becomes ISR-eligible when it ALSO exports
// `generateStaticParams`. With it absent, Next has no static-generation pass to
// attach the cache to, so the route renders per-request and `revalidate` is
// inert. Returning `[]` prerenders ZERO slugs at build time (build stays fast,
// no need to enumerate every product) while still flipping the segment into
// ISR mode: `dynamicParams` defaults to true, so the first request for any slug
// renders on-demand AND CACHES the result for `revalidate` seconds. Subsequent
// hits serve from cache with near-zero TTFB — which is the whole point of the
// LCP fix (field TTFB was 1,687 ms = 58% of the failing 2,922 ms LCP).
export async function generateStaticParams() {
  return [];
}

const getPriceTrendDetail = cache(async (slug: string) => {
  const apiBody = { url: slug };
  const response = await getRcDetail(apiBody.url); // Old: fetchPostServerPriceTrendsProductDetail(apiBody) — same call, now shared with the v6 design
  if (typeof response !== "object" || response?.statusCode !== 200) {
    return null;
  }
  return response.data;
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const isSlugValid = containsString(slug, "-price-trends");
  let data;
  try {
    data = await getPriceTrendDetail(slug);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!data || !isSlugValid) {
    return {
      title: "Page Not Found",
      description: "Page Not Found",
      alternates: {
        canonical: "/pagenotfound",
      },
      keywords: "Page Not Found",
      robots: {
        index: false,
        follow: false,
      },
      other: {
        "meta-tags": null,
        breadcrumb: "Page Not Found",
      },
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
  const hreflangLanguages = buildHreflangAlternates(
    language_versions as LanguageVersion[] | undefined,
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

const PriceTrendProducts = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const isSlugValid = containsString(slug, "-price-trends");

  if (!isSlugValid) {
    notFound();
  }

  // Performance note (2026-05-28): the "Latest Developments" endpoint
  // requires `product_id`, which is only known AFTER the product-detail
  // call resolves. To avoid a serial waterfall (detail → news), the 3
  // product-agnostic fetches (testimonials / client-logos / counters)
  // are fired in parallel with the detail call as before, and the news
  // fetch is fired the moment the detail resolves — overlapping with
  // whatever's still in-flight. Net effect: the latest-news call adds
  // ~zero added wall-clock latency unless every other fetch finished
  // first, in which case the page would have been waiting on detail
  // anyway. No CrUX regressor here.
  const detailPromise = getPriceTrendDetail(slug);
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
      revalidatePath(`/resource-center/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (!data) {
    notFound();
  }

  // Kick off latest-news fetch now that ProductID is known. Fail-soft:
  // any error from the endpoint resolves to `null` so the page never
  // crashes — the card simply doesn't render (see LatestDevelopments
  // component's empty-state gate).
  // owner_type="price-trend-product" (this is the PT product detail page).
  // The helper already fails soft to [] on error / non-200 / no-data, so the
  // extra `.catch` is belt-and-suspenders only — the card hides either way.
  // limit 2 (2026-07-24 redesign): the inline <LatestDevelopmentInline/> block
  // shows only 2 items by default (INITIAL_COUNT), then fetches the rest CLIENT-
  // side on "View More". SSR-fetching just 2 keeps the server render cheap →
  // lower TTFB (the whole point of the split). Was 4 (fed the old right-column
  // modal card, now retired). "View More" fires one client call for the full
  // list. OLD (preserved per repo rule): the limit was `4`.
  const newsPromise = fetchServerLatestNewsFirstPage(
    "price-trend-product",
    data.ProductID,
    2,
  ).catch(() => []);

  const [sideResults, newsRespRaw] = await Promise.all([
    sidePromises,
    newsPromise,
  ]);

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

  // ORIGINAL pre-2026-05-28 fetch block (preserved per repo rule
  // "never delete old code"). Restored by swapping back to a single
  // 4-tuple Promise.allSettled and dropping the news fetch. The
  // restructure above was purely additive — same 4 calls plus news,
  // no behavior change to the existing 4.
  //
  //   const results = await Promise.allSettled([
  //     getPriceTrendDetail(slug),
  //     fetchTestimonials(),
  //     fetchClientLogos(),
  //     fetchCounterValues(),
  //   ]);
  //   const data = results[0].status === "fulfilled" ? results[0].value : null;
  //   const testimonialResp =
  //     results[1].status === "fulfilled" ? results[1].value : null;
  //   const clientResp =
  //     results[2].status === "fulfilled" ? results[2].value : null;
  //   const counterValuesResp =
  //     results[3].status === "fulfilled" ? results[3].value : null;
  //   if (!data) { notFound(); }

  const {
    ProductID: id,
    CategoryID: industryId,
    Name: name,
    Heading: heading,
    Url: url,
    AnalyticsDescription: analyticsDescription,
    // `pt_table_data` (2026-07-24 redesign): the API now splits the old single
    // description into two params — this regional-overview / price-table block
    // and `AnalyticsDescription` (the rest). Threaded through the container to
    // PriceCarousel, where it renders ABOVE the inline Latest Development block
    // and the main description. May be null on legacy / unpopulated products —
    // PriceCarousel skips the empty case (no empty div, no CLS).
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
    // "Last Updated" badge (2026-05-12): API exposes `ModifiedDate` on the
    // price-trend product payload (same envelope that already gives us
    // `CreatedDate` for the article/dataset JSON-LD above). Pulled here so
    // the value can be threaded into PriceTrendDetailContainer → context →
    // PriceCarousel, where the badge renders below the first H2 in the
    // left-side description column. No extra network round-trip — same
    // `fetchPostServerPriceTrendsProductDetail` call already in flight.
    ModifiedDate: modifiedDate,
    //English static words dynamic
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
    // New `pt_table_data` param (2026-07-24) → PriceCarousel (see destructure).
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
    // Threaded into PriceTrendDetailContainer for the "Last Updated" badge
    // (see destructure comment above). Falsy values short-circuit rendering
    // in PriceCarousel — no placeholder, no fallback text.
    modifiedDate: localizeMonths(staticWords, modifiedDate), // 2026-12-03: translated month (display only); Old: modifiedDate,
  };

  // Crash-hardening (2026-07-29): assert `Array.isArray(data)` before handing
  // the value to the client carousel. A `{ statusCode: 200, data: {…} }`
  // envelope (non-array) would otherwise reach `.map` in TestimonialCarousel →
  // client error boundary. The truthiness check alone didn't guarantee an array.
  const testimonials: TestimonialApiData[] =
    testimonialResp?.statusCode === 200 && Array.isArray(testimonialResp?.data)
      ? testimonialResp.data
      : [];

  // Crash-hardening (2026-07-29): `data?.length > 0` is satisfied by any value
  // with a numeric `length` (e.g. a non-empty string), which would then hit
  // `.map` in OurClientsPcr → client crash. Require an actual array.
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

  // "Latest Developments" data (2026-05-28): defensive extraction of the
  // `data: [...]` array from the latest-news envelope. Mirrors the same
  // shape-check pattern used for testimonials / clientLogos /
  // counterValues above — `statusCode === 200` + `Array.isArray(data)`.
  // Falls through to an empty array on any failure mode (network error,
  // non-200, malformed payload, axios error object), so the
  // LatestDevelopments component's `.length > 0` gate cleanly hides the
  // card without rendering an empty shell (no CLS risk from a
  // collapsing card).
  // (2026-06-01) `newsRespRaw` is now the first-page items array directly —
  // `fetchServerLatestNewsFirstPage` already unwrapped the envelope and gated
  // error/non-200/no-data down to []. So we just guard it's an array and cast
  // to the card's loose item shape; the `.length > 0` gate inside the
  // LatestDevelopments component hides the card when it's empty (no shell, no
  // CLS).
  const latestNews: Array<Record<string, string | null>> = Array.isArray(
    newsRespRaw,
  )
    ? (newsRespRaw as unknown as Array<Record<string, string | null>>)
    : [];

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/resource-center/${slug}`;
  const productName = name || slug;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Resource Center", url: "resource-center" },
    { name: seoData?.BreadCrumb || productName, url: `${slug}` },
  ]);

  // const categoryName = (category as Record<string, string>)?.CategoryName || "";

  const regions: string[] = Array.isArray(
    (priceTrendProductDetail as Record<string, unknown>)?.country_region,
  )
    ? // Crash-hardening (2026-07-29): `Array.isArray` guards the container but
      // not its elements. A `country_region: [null]` payload made `r.key` throw
      // a 500 mid-render — optional-chain the element and drop empties.
      (
        (priceTrendProductDetail as Record<string, unknown>)
          .country_region as Record<string, string>[]
      )
        .map((r) => r?.key)
        .filter((k): k is string => Boolean(k))
    : [];

  // const productSchema = generatePriceTrendProductSchema({
  //   name: `${productName} Price Database & Dashboard`,
  //   description: seoData?.MetaDescription || "",
  //   url: pageUrl,
  //   ...(categoryName ? { category: categoryName } : {}),
  //     image: "/price-trend-products/dashboard2.webp",
  // });

  // Author Module JSON-LD (2026-06-17):
  //   Build standalone Person nodes for each FILTERED author (those that
  //   passed `hasPublicProfile` above — guaranteed author_slug + linkedin_url).
  //   Each Person has a stable `@id` of `<base>/author/<slug>#person`. Empty
  //   array when `authors` is null/empty → safe to spread / map either way.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  //   `@id` refs the Article's `author` field points at; Google resolves them
  //   against the Person nodes also sitting in the @graph below. Empty →
  //   generatePriceTrendArticleSchema falls back to the Organization author.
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
    // Person `@id` refs → Article `author` becomes an array of references
    // instead of the default Organization. Empty/missing → Organization
    // fallback inside the generator (legacy products with no public authors).
    authorRefs,
  });

  const datasetSchema = generatePriceTrendDatasetSchema({
    name: `${productName} Price Trend Data`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    // Crash-hardening (2026-07-29): only call `.split` when MetaKeywords is
    // actually a string. A truthy non-string (number/array from a malformed
    // payload) would make `.split` "not a function" → 500 building the schema.
    keywords:
      typeof seoData?.MetaKeywords === "string"
        ? seoData.MetaKeywords.split(",").map((k: string) => k.trim())
        : [],
    spatialCoverage: regions.length > 0 ? regions : undefined,
    // variableMeasured: `${productName} Price (USD/MT)`,
    variableMeasured: `${productName} Price`,
  });

  // FAQPage node — built from the same `product_faqs` data the visible
  // <ProductFaqs/> accordion renders. Returns null when the product has no
  // valid FAQs, so it's spread into the @graph conditionally (never an empty
  // FAQPage, which Google flags).
  const faqSchema = generateFaqSchema(
    productFaqs as API_ProductFaqs[] | null | undefined,
  );

  const jsonLdNode = (
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            // productSchema,
            articleSchema,
            datasetSchema,
            // Author Module (2026-06-17): standalone Person nodes the
            // Article's `author` @id refs resolve against. Empty when no
            // qualifying authors → spread is a no-op (prior @graph shape).
            ...authorPersonSchemas,
            // FAQPage — omitted entirely when the product has no FAQs.
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
  );

  // Design switch (2026-11-27; rule changed to the API flag is_ui_b === 1 on 2026-11-27 later): v6 design; else the old layout below,
  // untouched. Same JSON-LD + metadata for both. Rc6DPage re-uses the cached detail fetch above (no second API call).
  if (resolveDesign(data) === "new") {
    return (
      <>
        {jsonLdNode}
        <Rc6DShell>
          <Rc6DPage slug={slug} liveRoutes />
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
          // Server-rendered banner (LCP fix, Lever B). Heading-only
          // (H1 + breadcrumb + byline); the mobile sticky strip is rendered as
          // a client island by the container. `name`/`heading`/`seoData`/
          // `modifiedDate` all come off the already-in-flight product payload;
          // `authors` is the `hasPublicProfile`-filtered list. EN route passes
          // no `writtenByLabel` → byline falls back to "Written By".
          banner={
            <PriceTrendBanner
              productName={name}
              heading={heading || ""}
              seoData={seoData}
              authors={authors}
              modifiedDate={modifiedDate}
            />
          }
          testimonials={testimonials}
          clientLogos={clientLogos}
          counterValues={counterValues as API_COUNTER_TYPE}
          // "Latest Developments" card (2026-05-28): server-fetched
          // news array threaded through to the right-column component
          // via context. May be `[]` for legacy products / empty
          // endpoint results — the card gates on length > 0 so the
          // empty case renders nothing (no empty shell, no CLS).
          latestNews={latestNews}
          authors={authors}
          staticWords={staticWords}
          // Server "now" (2026-07-17): frozen epoch-ms handed to the client
          // HistoricalPriceTrend so its rolling-12-month default slice is
          // computed from a single stable timestamp (no SSR/hydration drift →
          // no un-gated CLS). Re-evaluated each ISR revalidate (300s).
          nowTs={Date.now()}
        />
      </div>
    </>
  );
};

export default PriceTrendProducts;

// import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
// import Banner from "@/components/ui/sections/price-trend-products/Banner";
// import HistoricalNav from "@/components/ui/sections/price-trend-products/HistoricalNav";
// import PriceCarousel from "@/components/ui/sections/price-trend-products/PriceCarousel";
// import ProcurementBasement from "@/components/ui/sections/price-trend-products/ProcurementBasement";
// import ProcurementDatabase from "@/components/ui/sections/price-trend-products/ProcurementDatabase";
// import RelatedNews from "@/components/ui/sections/price-trend-products/RelatedNews";
// import SubscriptionBanner from "@/components/ui/sections/price-trend-products/SubscriptionBanner";
// import SubscriptionPlans from "@/components/ui/sections/price-trends/SubscriptionPlans";

// if (false)
//   console.log(
//     id,
//     industryId,
//     commonHeadLine,
//     url,
//     analyticsDescription,
//     category,
//     "other"
//   );
