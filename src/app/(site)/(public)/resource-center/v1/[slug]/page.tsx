// Demo RD page (v1): an EMR-informed (expertmarketresearch.com) rebuild of the
// resource-center price-trend product page — many named, anchored sections +
// a sticky TOC instead of one long scroll, real content front-loaded ahead of
// the generic marketing tail. Sibling to /resource-center/[slug]-price-trends
// (same backend payload), kept NOINDEX+NOFOLLOW since it duplicates that
// page's content and isn't meant to compete with it in search.
// Moved 2026-09-17 from /price-trends/[slug] to /resource-center/v1/[slug] so
// future redesign attempts can live side-by-side as v2/[slug], v3/[slug], etc.
// for easy comparison, instead of overwriting this one in place. Its
// components live under sections/price-trend-demo/price-trend-v1/ — every
// other version's components go in a sibling price-trend-vN/ folder under
// that same price-trend-demo/ parent.
import { cache } from "react";
import { notFound } from "next/navigation";
import {
  fetchPostServerPriceTrendsProductDetail,
  fetchServerLatestNewsFirstPage,
} from "@/lib/price-trends/api.sever";
import { Author, fetchPriceTrendProductAuthors, hasPublicProfile } from "@/lib/author/api";
import { containsString } from "@/utils/helpers";
import { UrlParams } from "@/types";
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generatePriceTrendArticleSchema } from "@/lib/seo-data/priceTrendArticleSchema";
import { generatePriceTrendDatasetSchema } from "@/lib/seo-data/priceTrendDatasetSchema";
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";
import type { API_ProductFaqs } from "@/interfaces";
import PriceTrendDemoPage, {
  type PriceTrendDemoData,
} from "@/components/ui/sections/price-trend-demo/price-trend-v1/PriceTrendDemoPage";

export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

const toProductSlug = (slug: string) => slug.replace(/-price-trends$/i, "");
const toPublicSlug = (productSlug: string) => `${productSlug}-price-trends`;

const getDetail = cache(async (productSlug: string) => {
  const response = await fetchPostServerPriceTrendsProductDetail({ url: productSlug });
  if (typeof response !== "object" || response?.statusCode !== 200) return null;
  return response.data;
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;
  if (!containsString(slug, "-price-trends")) {
    return { title: "Page Not Found", robots: { index: false, follow: false } };
  }

  const productSlug = toProductSlug(slug);
  let data;
  try {
    data = await getDetail(productSlug);
  } catch {
    return { title: "Procurement Resource", robots: { index: false, follow: false } };
  }
  if (!data) {
    return { title: "Page Not Found", robots: { index: false, follow: false } };
  }

  const seoData = data.price_trend_seo_data || {};
  const productName = data.Name || productSlug;
  const publicSlug = toPublicSlug(productSlug);

  return {
    title: seoData.MetaTitle || `${productName} Price Trend, Index, Forecast & Analysis`,
    description: seoData.MetaDescription || "",
    // Demo sandbox: never competes with the production resource-center URL
    // this page mirrors — canonical points there, robots is fully noindex.
    alternates: { canonical: `${BASE_URL}/resource-center/${publicSlug}` },
    robots: { index: false, follow: false },
  };
}

const PriceTrendsDemoRoute = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  if (!containsString(slug, "-price-trends")) notFound();

  const productSlug = toProductSlug(slug);
  const publicSlug = toPublicSlug(productSlug);

  let detail;
  try {
    detail = await getDetail(productSlug);
  } catch {
    try {
      revalidatePath(`/resource-center/v1/${slug}`);
    } catch {
      // best-effort
    }
    return <TransientErrorFallback />;
  }
  if (!detail) notFound();

  const authorResp = await fetchPriceTrendProductAuthors(publicSlug).catch(() => null);
  const rawAuthors = (authorResp?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const latestNews = await fetchServerLatestNewsFirstPage(
    "price-trend-product",
    detail.ProductID,
    3,
  ).catch(() => []);

  const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

  const seoData = detail.price_trend_seo_data || {};
  const productName: string = detail.Name || productSlug;
  const heading: string = detail.Heading || "Price Trend Analysis";

  const data: PriceTrendDemoData = {
    productName,
    heading,
    breadcrumbLabel: seoData.BreadCrumb,
    metaDescription: seoData.MetaDescription || "",
    categoryName: (detail.category as Record<string, string>)?.CategoryName || "",
    modifiedDate: detail.ModifiedDate || "",
    url: detail.Url || productSlug,
    ptTableData: (detail.pt_table_data as string) || "",
    analyticsDescription: (detail.AnalyticsDescription as string) || "",
    otherDescription: (detail.OtherDescription as string) || "",
    priceTrendProductDetail:
      (detail.price_trend_product_detail as Record<string, unknown>) || null,
    historicalPriceTrend: arr<Record<string, string>>(detail.historical_price_trend),
    productFaqs: arr<API_ProductFaqs>(detail.product_faqs),
    pcrReportList: arr<Record<string, string>>(detail.pcr_report_list),
    mcrReportList: arr<Record<string, string>>(detail.mrr_report_list),
    articleList: arr<Record<string, string>>(detail.article_list),
    latestNews: arr(latestNews),
    authors,
  };

  const pageUrl = `${BASE_URL}/resource-center/v1/${publicSlug}`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Resource Center", url: "resource-center" },
    { name: seoData.BreadCrumb || productName, url: `v1/${publicSlug}` },
  ]);
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, BASE_URL);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));
  const articleSchema = generatePriceTrendArticleSchema({
    headline: seoData.MetaTitle || `${productName} ${heading}`,
    description: seoData.MetaDescription || "",
    url: pageUrl,
    datePublished: detail.CreatedDate || "",
    dateModified: (detail as Record<string, unknown>).jsonDateModified as string || "",
    authorRefs,
  });
  const datasetSchema = generatePriceTrendDatasetSchema({
    name: `${productName} Price Trend Data`,
    description: seoData.MetaDescription || "",
    url: pageUrl,
    keywords:
      typeof seoData.MetaKeywords === "string"
        ? seoData.MetaKeywords.split(",").map((k: string) => k.trim())
        : [],
    variableMeasured: `${productName} Price`,
  });
  const faqSchema = generateFaqSchema(detail.product_faqs as API_ProductFaqs[] | null | undefined);

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            articleSchema,
            datasetSchema,
            ...(faqSchema ? [faqSchema] : []),
            ...authorPersonSchemas,
          ],
        }}
      />
      <PriceTrendDemoPage data={data} />
    </>
  );
};

export default PriceTrendsDemoRoute;
