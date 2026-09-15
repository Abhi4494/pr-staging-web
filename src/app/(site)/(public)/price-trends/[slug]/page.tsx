// ============================================================================
// /price-trends/[slug]  —  CLEAN-ROOM, zero-CLS price-trend product page
// ----------------------------------------------------------------------------
// FULL-CATALOG REBUILD (2026-09-15, branch feat/price-trends-full-rebuild):
// resurrected from the 2026-05-22 pilot (retired 2026-07-10, backed up at
// dummy/old-code/2026-07-10/price-trends-slug-experiment/) with the 2-slug
// pilot allowlist removed — every product resolves here now, same as the
// production route. Goal this round: prove out the same zero-CLS,
// mostly-server-component architecture at full scale so it can compete for
// more organic queries once promoted, not just diagnose CLS on 2 products.
//
// Sibling route to the production /resource-center/[slug]-price-trends page.
// Same backend payload (POST product/price-trend), but rendered by a pure
// Server Component tree (PriceTrendCleanPage) engineered for CLS = 0,
// text-LCP and near-zero INP. See PriceTrendCleanPage.tsx for the full CWV
// rationale.
//
// URL: /price-trends/<product-slug>-price-trends (suffix kept, decided
// 2026-05-22, to avoid confusion with the resource-center URLs; the route
// still strips it internally via toProductSlug for the API call).
//
// DUPLICATE-CONTENT POSTURE — see PRICE_TRENDS_CLEAN_IS_PROMOTED below. This
// is NOT a decision this file makes alone: until the user decides whether
// this route replaces or permanently coexists with resource-center, it stays
// noindex + canonical-pointed-at-resource-center so it can never compete with
// (or dilute) the page that currently holds 79% of the site's organic clicks.
// ============================================================================

import { cache } from "react";
import { notFound } from "next/navigation";
import PriceTrendCleanPage, {
  PriceTrendCleanData,
} from "@/components/ui/sections/price-trend-clean/PriceTrendCleanPage";
import {
  fetchPostServerPriceTrendsProductDetail,
  // "Latest Development" block (2026-09-15 — porting production's 2026-07-24+
  // feature): server-side first-page fetch for the top-of-column news block.
  // Same module as the detail call so they share the `cache()` boundary.
  fetchServerLatestNewsFirstPage,
} from "@/lib/price-trends/api.sever";
import { containsString } from "@/utils/helpers";
// Note (2026-05-25, Fix 3 redo): `fetchClientLogos` / `fetchTestimonials` /
// `fetchCounterValues` are NO LONGER imported here. Each fetch now lives
// inside its matching Suspense-wrapped server component in Sections.tsx
// (CountersServer / ClientsServer / TestimonialsServer). This file only
// awaits the page-detail fetch — the one the H1 / LCP element needs.
import { UrlParams } from "@/types";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generatePriceTrendArticleSchema } from "@/lib/seo-data/priceTrendArticleSchema";
import { generatePriceTrendDatasetSchema } from "@/lib/seo-data/priceTrendDatasetSchema";
// FAQPage JSON-LD (2026-06-01) — built from the same `product_faqs` array the
// visible <ProductFaqs/> accordion uses (see resource-center for the pattern).
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import type { API_ProductFaqs } from "@/interfaces";
// Author Module JSON-LD (2026-09-15 — wiring this route for the first time;
// production resource-center/[slug] has had this since 2026-06-17. Was
// intentionally left unwired here — see the fallback comment in
// priceTrendArticleSchema.tsx that name-checks this exact route).
import {
  Author,
  fetchPriceTrendProductAuthors,
  hasPublicProfile,
} from "@/lib/author/api";
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";

// ISR — same family cadence as the homepage/RD pages. A cached HTML document
// is what keeps TTFB (and therefore LCP) fast.
export const revalidate = 300;

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

// SINGLE SOURCE OF TRUTH for this route's indexing/canonical posture — same
// one-flag-flip pattern as CAPTCHA_MODE in src/utils/helpers.ts. While this
// branch is under review, leave `false`: the page stays out of the index and
// self-identifies (via canonical) as a duplicate of the resource-center URL
// it mirrors. Flip to `true` ONLY after the user has explicitly decided this
// route's long-term relationship to resource-center/[slug] (replace it vs.
// stay a permanently-noindexed pattern donor) — see the plan doc for the
// open decision. No other code change is needed to promote.
const PRICE_TRENDS_CLEAN_IS_PROMOTED = false;

// The clean URL carries the bare product slug; the backend `Url` field is also
// the bare slug (verified), so we pass it straight through. We still strip a
// trailing "-price-trends" defensively in case someone links the suffixed form.
const toProductSlug = (slug: string) => slug.replace(/-price-trends$/i, "");

// Public URL keeps the suffix (see header) — build it from the bare slug so the
// canonical + JSON-LD are self-referential to the form the listings link to.
const toPublicSlug = (productSlug: string) => `${productSlug}-price-trends`;

// React.cache() dedupes the fetch between generateMetadata and the page render
// (single network round-trip per request).
const getDetail = cache(async (productSlug: string) => {
  const response = await fetchPostServerPriceTrendsProductDetail({
    url: productSlug,
  });
  if (typeof response !== "object" || response?.statusCode !== 200) return null;
  return response.data;
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Same validation as production resource-center/[slug] — any slug missing
  // the "-price-trends" suffix is treated as not-found. No allowlist anymore:
  // every product is eligible.
  if (!containsString(slug, "-price-trends")) {
    return {
      title: "Page Not Found",
      description: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }

  const productSlug = toProductSlug(slug);
  const data = await getDetail(productSlug);

  if (!data) {
    return {
      title: "Page Not Found",
      description: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }

  const seoData = data.price_trend_seo_data || {};
  const productName = data.Name || productSlug;
  const publicSlug = toPublicSlug(productSlug);
  const selfUrl = `${BASE_URL}/price-trends/${publicSlug}`;
  // While NOT promoted: canonical points at the resource-center URL this page
  // mirrors — a stronger duplicate-content signal than noindex alone, and the
  // one that matters if noindex is ever missed by a crawler. Once promoted,
  // canonical becomes self-referential like every other RD page.
  const canonical = PRICE_TRENDS_CLEAN_IS_PROMOTED
    ? selfUrl
    : `${BASE_URL}/resource-center/${publicSlug}`;

  return {
    title:
      seoData.MetaTitle ||
      `${productName} Price Trend, Index, Forecast & Analysis`,
    description: seoData.MetaDescription || "",
    alternates: { canonical },
    keywords: seoData.MetaKeywords,
    // Branch-review posture: noindex, follow (crawl through it, don't rank
    // it) + canonical → resource-center, so this can NEVER compete with the
    // production page while under review. Flip PRICE_TRENDS_CLEAN_IS_PROMOTED
    // above once the user decides this route's long-term fate.
    robots: PRICE_TRENDS_CLEAN_IS_PROMOTED
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: seoData.MetaTitle || productName,
      description: seoData.MetaDescription || "",
      url: selfUrl,
      siteName: "Procurement Resource",
      type: "website",
    },
  };
}

const PriceTrendsCleanRoute = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  // Same validation as production resource-center/[slug] — no more pilot
  // allowlist, every "-price-trends" slug resolves.
  if (!containsString(slug, "-price-trends")) notFound();
  const productSlug = toProductSlug(slug);
  const publicSlug = toPublicSlug(productSlug);

  // ── Fix 3 (redo 2026-05-25) — Suspense streaming ────────────────────────
  // Only the page-detail fetch is awaited here: the H1 / banner / analytics
  // body all need its payload before they can render, and the H1 is the LCP
  // element on this page. The three global fetches (counter values, client
  // logos, testimonials) have moved INSIDE their matching server components
  // (CountersServer / ClientsServer / TestimonialsServer in Sections.tsx),
  // each wrapped in <Suspense> inside PriceTrendCleanPage — so this file
  // doesn't even know they exist anymore. When the slowest global fetch
  // holds the stream open, the H1 has already flushed.
  //
  // For cache hits (Vercel ISR `revalidate=300`), the full HTML is already
  // resolved in cache, so the Suspense boundaries are transparent — no
  // visible swap. The win fires on cache miss / regeneration requests (the
  // 4,175ms responseEnd case we measured 2026-05-25), where the HTML for the
  // H1 + analytics body can flush BEFORE the global fetches resolve.
  // Author Module (2026-09-15): fetched in parallel with the detail call —
  // it's independent of it (only needs the public slug, known upfront) — and
  // fails soft to `null` so a flaky authors endpoint never 404s the page.
  const [detail, authorResp] = await Promise.all([
    getDetail(productSlug),
    fetchPriceTrendProductAuthors(publicSlug).catch(() => null),
  ]);
  if (!detail) notFound();

  const rawAuthors = (authorResp?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  // Latest Development (2026-09-15): needs detail.ProductID, which is only
  // known after `detail` resolves — same overlap pattern production uses
  // (kicks off the moment the id is known, fails soft to []).
  const latestNews = await fetchServerLatestNewsFirstPage(
    "price-trend-product",
    detail.ProductID,
    2,
  ).catch(() => []);

  // Previous implementation (kept commented per repo "do not delete old code"
  // rule — revert by restoring this block + the imports above):
  //
  // const results = await Promise.allSettled([
  //   getDetail(productSlug),
  //   fetchTestimonials(),
  //   fetchClientLogos(),
  //   fetchCounterValues(),
  // ]);
  // const detail = results[0].status === "fulfilled" ? results[0].value : null;
  // const testimonialResp = results[1].status === "fulfilled" ? results[1].value : null;
  // const clientResp = results[2].status === "fulfilled" ? results[2].value : null;
  // const counterResp = results[3].status === "fulfilled" ? results[3].value : null;
  // if (!detail) notFound();
  // const testimonials: TestimonialApiData[] = testimonialResp?.statusCode === 200 && testimonialResp?.data ? testimonialResp.data : [];
  // const clientLogos: ClientLogos[] = typeof clientResp !== "string" && clientResp?.statusCode === 200 && clientResp?.data?.length > 0 ? clientResp.data : [];
  // const counterValues = typeof counterResp !== "string" && counterResp?.statusCode === 200 && counterResp?.data ? (counterResp.data as Record<string, number | string>) : null;

  const seoData = detail.price_trend_seo_data || {};
  const productName: string = detail.Name || productSlug;
  const heading: string = detail.Heading || "Price Trend Analysis";

  // Helper: coerce a possibly-null/undefined API list into a real array so the
  // section components can rely on Array methods. The backend returns [] for
  // empty lists on most products, but null shows up on some.
  const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

  const data: PriceTrendCleanData = {
    productName,
    heading,
    categoryName:
      (detail.category as Record<string, string>)?.CategoryName || "",
    modifiedDate: detail.ModifiedDate || "",
    url: detail.Url || productSlug,
    productId: detail.ProductID,
    analyticsDescription: (detail.AnalyticsDescription as string) || "",
    // pt_table_data (2026-09-15) — real, quarterly-refreshed "{Product} Price
    // Trend Q_ YYYY" block. Already part of this same `detail` fetch; was
    // never threaded through on this route (resource-center/[slug] renders it,
    // this one didn't). Free content win, zero extra network cost.
    ptTableData: (detail.pt_table_data as string) || "",
    otherDescription: (detail.OtherDescription as string) || "",
    metaDescription: seoData.MetaDescription || "",
    // Full data surface — every list the production page binds, threaded so no
    // section is silently dropped (sections self-hide when their list is empty).
    priceTrendProductDetail:
      (detail.price_trend_product_detail as Record<string, unknown>) || null,
    historicalPriceTrend: arr<Record<string, string>>(detail.historical_price_trend),
    productFaqs: arr<Record<string, unknown>>(detail.product_faqs),
    pcrReportList: arr<Record<string, string>>(detail.pcr_report_list),
    mcrReportList: arr<Record<string, string>>(detail.mrr_report_list),
    articleList: arr<Record<string, string>>(detail.article_list),
    // Latest Development (2026-09-15) — SSR first-page slice; PtLatestDevelopment
    // fetches the rest client-side on "View More".
    latestNews: arr<Record<string, string>>(latestNews),
    // Visible Author byline (2026-09-15) — same hasPublicProfile-filtered list
    // already used for the JSON-LD Person nodes above.
    authors,
    // counterValues moved out of `data` (2026-05-25, Fix 3 redo) — the counter
    // values fetch now streams in under its own Suspense boundary via the
    // counterValuesPromise prop on PriceTrendCleanPage. See Sections.tsx →
    // CountersServer / CountersFallback.
  };

  // ── JSON-LD (SEO) — breadcrumb + article + dataset, same generators the
  // production route uses, pointed at the clean canonical URL (suffixed form,
  // matching the metadata canonical + the listing links). URL is always
  // self-referential here (unlike the meta canonical, which points at
  // resource-center while PRICE_TRENDS_CLEAN_IS_PROMOTED is false) — JSON-LD
  // describes where THIS content actually lives. ──
  const pageUrl = `${BASE_URL}/price-trends/${publicSlug}`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Price Trends", url: "price-trends" },
    { name: seoData.BreadCrumb || productName, url: publicSlug },
  ]);
  // Author Module JSON-LD (2026-09-15) — same pattern as the four production
  // RD pages: standalone Person nodes spread into the @graph, referenced by
  // the Article's `author` field via @id. Empty when the product has no
  // public-profile authors — generatePriceTrendArticleSchema falls back to
  // the Organization author in that case.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, BASE_URL);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));
  // jsonDateModified (2026-09-15, porting production commit 51704c77,
  // 2026-07-22): dedicated API field for JSON-LD dateModified — ModifiedDate
  // had been misreporting create/publish as modification date. Omitted
  // entirely when absent (matches resource-center/[slug]/page.tsx:466-484).
  const jsonDateModified =
    ((detail as Record<string, unknown>).jsonDateModified as string) || "";
  const articleSchema = generatePriceTrendArticleSchema({
    headline: seoData.MetaTitle || `${productName} ${heading}`,
    description: seoData.MetaDescription || "",
    url: pageUrl,
    datePublished: detail.CreatedDate || "",
    dateModified: jsonDateModified,
    authorRefs,
  });
  const datasetSchema = generatePriceTrendDatasetSchema({
    name: `${productName} Price Trend Data`,
    description: seoData.MetaDescription || "",
    url: pageUrl,
    keywords: seoData.MetaKeywords
      ? seoData.MetaKeywords.split(",").map((k: string) => k.trim())
      : [],
    // Unit suffix dropped 2026-09-15 (porting production commit cbc63949,
    // 2026-06-09) — was `${productName} Price (USD/MT)`.
    variableMeasured: `${productName} Price`,
  });

  // FAQPage — same `product_faqs` data the visible <ProductFaqs/> renders; null
  // when the product has no FAQs, so it's spread into the @graph conditionally.
  const faqSchema = generateFaqSchema(
    detail.product_faqs as API_ProductFaqs[] | null | undefined
  );

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            articleSchema,
            datasetSchema,
            // FAQPage — omitted entirely when the product has no FAQs.
            ...(faqSchema ? [faqSchema] : []),
            // Author Person nodes — empty array when no public-profile authors.
            ...authorPersonSchemas,
          ],
        }}
      />
      <PriceTrendCleanPage data={data} />
    </>
  );
};

export default PriceTrendsCleanRoute;
