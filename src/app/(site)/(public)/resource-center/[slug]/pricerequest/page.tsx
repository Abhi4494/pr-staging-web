import SubscribeContainer from "@/components/ui/sections/price-trend-products/subscribe/SubscribeContainer";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { AxiosError } from "axios";
import { notFound } from "next/navigation";
import React from "react";
import { cache } from "react";

// Cached so generateMetadata (below) and the page component share a single
// network round-trip for the same slug per request — mirrors the parent
// resource-center/[slug] route's `getPriceTrendDetail` pattern.
const getPriceTrendDetail = cache(async (slug: string) => {
  const apiBody = { url: slug };
  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  if (typeof response !== "object" || response?.statusCode !== 200) {
    return null;
  }
  return response.data;
});

// SEO parity with the parent resource-center/[slug] page: this pricerequest
// page must surface the SAME meta data (title, description, canonical,
// keywords, OpenGraph, Twitter) as its parent — the ONLY exception being
// robots, which is forced to noindex + nofollow here so the subscribe/price
// request variant never gets indexed.
export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const data = await getPriceTrendDetail(slug);

  // No data → minimal noindex/nofollow fallback (kept consistent with the
  // page's own notFound() guard below).
  if (!data) {
    return {
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { price_trend_seo_data: seoData } = data;
  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
      robots: {
        index: false,
        follow: false,
      },
    };

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    // Exception vs. parent route: always noindex + nofollow here.
    robots: {
      index: false,
      follow: false,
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

async function Subscribe({ params }: UrlParams) {
  const { slug } = await params;

  const response = await getPriceTrendDetail(slug);

  if (
    response === null ||
    typeof response === "string" ||
    response instanceof Error ||
    response instanceof AxiosError
  ) {
    notFound();
  }

  const { price_trend_seo_data: seoData } = response;

  return (
    <>
      <SubscribeContainer
        id={response?.ProductID || NaN}
        productName={response?.Name || slug.split("-").join(" ")}
        slug={slug}
        seoData={seoData}
      />
    </>
  );
}

export default Subscribe;
