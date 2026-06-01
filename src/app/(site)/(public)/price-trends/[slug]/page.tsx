// ============================================================================
// /price-trends/[slug]  —  CLEAN-ROOM, zero-CLS price-trend product page
// ----------------------------------------------------------------------------
// Sibling experiment to the production /resource-center/[slug]-price-trends
// route. Same backend payload (POST product/price-trend), but rendered by a
// pure Server Component tree (PriceTrendCleanPage) engineered for CLS = 0,
// text-LCP and near-zero INP. See PriceTrendCleanPage.tsx for the full CWV
// rationale.
//
// URL: /price-trends/<product-slug>-price-trends. The "-price-trends" suffix is
// KEPT (decided 2026-05-22) to avoid confusion with the resource-center URLs;
// the route still strips it internally (see toProductSlug) for the API call and
// the pilot allowlist, so the bare form resolves too. NOINDEX + NOFOLLOW
// (product requirement 2026-05-22) — the pilot is kept out of the search index
// (it duplicates the resource-center price-trend URLs). The self-referential
// canonical on the SUFFIXED form is retained but moot while noindex is set.
//
// Decoupled from PR-MCP / docs: this is a real Next.js route hitting the same
// `fetchPostServerPriceTrendsProductDetail` the production page uses.
// ============================================================================

import { cache } from "react";
import { notFound } from "next/navigation";
import PriceTrendCleanPage, {
  PriceTrendCleanData,
} from "@/components/ui/sections/price-trend-clean/PriceTrendCleanPage";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import { isPriceTrendPilotSlug } from "@/lib/price-trends/pilotProducts";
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

// ISR — same family cadence as the homepage/RD pages. A cached HTML document
// is what keeps TTFB (and therefore LCP) fast for this indexed page.
export const revalidate = 300;

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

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
  const productSlug = toProductSlug(slug);

  // Outside the pilot allowlist → noindex "Page Not Found" meta (the route
  // itself 404s below). Skip the fetch entirely for disallowed slugs.
  if (!isPriceTrendPilotSlug(productSlug)) {
    return {
      title: "Page Not Found",
      description: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }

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
  const canonical = `${BASE_URL}/price-trends/${toPublicSlug(productSlug)}`;

  return {
    title:
      seoData.MetaTitle ||
      `${productName} Price Trend, Index, Forecast & Analysis`,
    description: seoData.MetaDescription || "",
    alternates: { canonical },
    keywords: seoData.MetaKeywords,
    // NOINDEX + NOFOLLOW (2026-05-22, product requirement) — the pilot pages are
    // intentionally kept out of the search index (they duplicate the
    // resource-center price-trend URLs). Note this is an SEO directive only: it
    // does NOT remove these pages from CrUX field data — real Chrome visits
    // still feed the ORIGIN-level CrUX for procurementresource.com regardless of
    // robots. Was `{ index: true, follow: true }`.
    robots: { index: false, follow: false },
    openGraph: {
      title: seoData.MetaTitle || productName,
      description: seoData.MetaDescription || "",
      url: canonical,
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
  const productSlug = toProductSlug(slug);

  // Pilot allowlist gate — every non-pilot product 404s (stays on the
  // production /resource-center route). Bail before any fetch.
  if (!isPriceTrendPilotSlug(productSlug)) notFound();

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
  const detail = await getDetail(productSlug);
  if (!detail) notFound();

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
    analyticsDescription: (detail.AnalyticsDescription as string) || "",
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
    // counterValues moved out of `data` (2026-05-25, Fix 3 redo) — the counter
    // values fetch now streams in under its own Suspense boundary via the
    // counterValuesPromise prop on PriceTrendCleanPage. See Sections.tsx →
    // CountersServer / CountersFallback.
  };

  // ── JSON-LD (SEO) — breadcrumb + article + dataset, same generators the
  // production route uses, pointed at the clean canonical URL (suffixed form,
  // matching the metadata canonical + the listing links). ──
  const publicSlug = toPublicSlug(productSlug);
  const pageUrl = `${BASE_URL}/price-trends/${publicSlug}`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Price Trends", url: "price-trends" },
    { name: seoData.BreadCrumb || productName, url: publicSlug },
  ]);
  const articleSchema = generatePriceTrendArticleSchema({
    headline: seoData.MetaTitle || `${productName} ${heading}`,
    description: seoData.MetaDescription || "",
    url: pageUrl,
    datePublished: detail.CreatedDate || "",
    dateModified: detail.ModifiedDate || "",
  });
  const datasetSchema = generatePriceTrendDatasetSchema({
    name: `${productName} Price Trend Data`,
    description: seoData.MetaDescription || "",
    url: pageUrl,
    keywords: seoData.MetaKeywords
      ? seoData.MetaKeywords.split(",").map((k: string) => k.trim())
      : [],
    variableMeasured: `${productName} Price (USD/MT)`,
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
          ],
        }}
      />
      <PriceTrendCleanPage data={data} />
    </>
  );
};

export default PriceTrendsCleanRoute;
