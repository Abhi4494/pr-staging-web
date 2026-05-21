import { TestimonialApiData } from "@/components/ui/sections/homepage/TestimonialCarousel";
import { ClientLogos } from "@/components/ui/sections/pcr/OurClientsPcr";
import PriceTrendDetailContainer from "@/components/ui/sections/price-trend-products/PriceTrendDetailPageContainer";
import {
  fetchClientLogos,
  fetchCounterValues,
  fetchTestimonials,
} from "@/lib/common/api";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import { API_COUNTER_TYPE, UrlParams } from "@/types";
import { containsString, seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React from "react";
import { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// import { generatePriceTrendProductSchema } from "@/lib/seo-data/priceTrendProductSchema";
import { generatePriceTrendArticleSchema } from "@/lib/seo-data/priceTrendArticleSchema";
import { generatePriceTrendDatasetSchema } from "@/lib/seo-data/priceTrendDatasetSchema";

// export const dynamic = "force-dynamic";
// export const revalidate = 0;

const getPriceTrendDetail = cache(async (slug: string) => {
  const apiBody = { url: slug };
  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  if (typeof response !== "object" || response?.statusCode !== 200) {
    return null;
  }
  return response.data;
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const isSlugValid = containsString(slug, "-price-trends");
  const data = await getPriceTrendDetail(slug);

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

  const { price_trend_seo_data: seoData } = data;
  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
    };

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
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

  const results = await Promise.allSettled([
    getPriceTrendDetail(slug),
    fetchTestimonials(),
    fetchClientLogos(),
    fetchCounterValues(),
  ]);

  const data = results[0].status === "fulfilled" ? results[0].value : null;
  const testimonialResp =
    results[1].status === "fulfilled" ? results[1].value : null;
  const clientResp =
    results[2].status === "fulfilled" ? results[2].value : null;
  const counterValuesResp =
    results[3].status === "fulfilled" ? results[3].value : null;

  if (!data) {
    notFound();
  }

  const {
    ProductID: id,
    CategoryID: industryId,
    Name: name,
    Heading: heading,
    Url: url,
    AnalyticsDescription: analyticsDescription,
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
  } = data;

  const pageData = {
    id,
    industryId,
    productName: name,
    url,
    heading,
    analyticsDescription,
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
    modifiedDate,
  };

  const testimonials: TestimonialApiData[] =
    testimonialResp?.statusCode === 200 && testimonialResp?.data
      ? testimonialResp.data
      : [];

  const clientLogos: ClientLogos[] =
    typeof clientResp !== "string" &&
    clientResp?.statusCode === 200 &&
    clientResp?.data?.length > 0
      ? clientResp.data
      : [];

  const counterValues =
    typeof counterValuesResp !== "string" &&
    counterValuesResp?.statusCode === 200 &&
    counterValuesResp?.data
      ? counterValuesResp.data
      : {};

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
    (priceTrendProductDetail as Record<string, unknown>)?.country_region
  )
    ? (
        (priceTrendProductDetail as Record<string, unknown>)
          .country_region as Record<string, string>[]
      ).map((r) => r.key)
    : [];

  // const productSchema = generatePriceTrendProductSchema({
  //   name: `${productName} Price Database & Dashboard`,
  //   description: seoData?.MetaDescription || "",
  //   url: pageUrl,
  //   ...(categoryName ? { category: categoryName } : {}),
  //     image: "/price-trend-products/dashboard2.webp",
  // });

  const articleSchema = generatePriceTrendArticleSchema({
    headline: seoData?.MetaTitle || `${productName} ${heading || "Price Trend and Forecast"}`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    datePublished: data.CreatedDate || "",
    dateModified: data.ModifiedDate || "",
  });

  const datasetSchema = generatePriceTrendDatasetSchema({
    name: `${productName} Price Trend Data`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    keywords: seoData?.MetaKeywords
      ? seoData.MetaKeywords.split(",").map((k: string) => k.trim())
      : [],
    spatialCoverage: regions.length > 0 ? regions : undefined,
    variableMeasured: `${productName} Price (USD/MT)`,
  });

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            // productSchema,
            articleSchema,
            datasetSchema,
          ],
        }}
      />
      <div>
        <PriceTrendDetailContainer
          {...pageData}
          testimonials={testimonials}
          clientLogos={clientLogos}
          counterValues={counterValues as API_COUNTER_TYPE}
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
