// 'use client';
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import Banner from "@/components/ui/sections/price-trend-products/Banner";
import HistoricalNav from "@/components/ui/sections/price-trend-products/HistoricalNav";
import PriceCarousel from "@/components/ui/sections/price-trend-products/PriceCarousel";
import ProcurementBasement from "@/components/ui/sections/price-trend-products/ProcurementBasement";
import ProcurementDatabase from "@/components/ui/sections/price-trend-products/ProcurementDatabase";
import RelatedNews from "@/components/ui/sections/price-trend-products/RelatedNews";
import SubscriptionBanner from "@/components/ui/sections/price-trend-products/SubscriptionBanner";
import SubscriptionPlans from "@/components/ui/sections/price-trends/SubscriptionPlans";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import { UrlParams } from "@/types";

import React from "react";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const apiBody = {
    url: slug,
  };
  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);

  const { price_trend_seo_data: seoData } = response.data;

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
      "breadcrumb": seoData.BreadCrumb,
    },
  };
}

const PriceTrendProducts = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const apiBody = {
    url: slug,
  };

  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);

  const {
    ProductID: id,
    CategoryID: industryId,
    Name: name,
    Url: url,
    AnalyticsDescription: analyticsDescription,
    OtherDescription: otherDescription,
    category,
    // price_trend_seo_data: seoData,
  } = response.data;

  const commonHeadLine = `${name} Price Trend and Forecast `;

  if(false) console.log(id,industryId, commonHeadLine, url, analyticsDescription, category, "other");

  return (
    <>
      <div>
        <Banner currentPathName={name} />
        <PriceCarousel description={otherDescription} />
        <ProcurementBasement />
        <SubscriptionBanner />
        <HistoricalNav />
        <SubscriptionPlans />
        <RelatedNews />
        <OurClientsPcr />
        <ProcurementDatabase />
      </div>
    </>
  );
};

export default PriceTrendProducts;
