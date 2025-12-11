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
import { containsString } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React from "react";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const isSlugValid = containsString(slug, "-price-trends");

  const apiBody = {
    url: slug,
  };
  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  if (
    typeof response !== "object" ||
    (response && response.statusCode !== 200) ||
    !isSlugValid
  ) {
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
      breadcrumb: seoData.BreadCrumb,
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

  const isSlugValid = containsString(slug, "-price-trends");

  if (!isSlugValid) {
    notFound();
  }

  const priceTrentApiResponse = {
    ProductID: null,
    CategoryID: null,
    Name: null,
    Url: null,
    Heading: null,
    AnalyticsDescription: null,
    OtherDescription: null,
    category: null,
    price_trend_product_detail: null,
    historical_price_trend: null,
    article_list: null,
    pcr_report_list: null,
    mrr_report_list: null,
    price_trend_seo_data: null,
  };

  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  if (
    typeof response !== "string" &&
    response.statusCode === 200 &&
    response.data
  )
    Object.assign(priceTrentApiResponse, response.data);
  else {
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
    price_trend_seo_data: seoData,
  } = priceTrentApiResponse;

  // const commonHeadLine = `${name} Price Trend and Forecast `;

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
    seoData,
  };

  const testimonials: TestimonialApiData[] = [];
  const testimonialResp = await fetchTestimonials();
  if (testimonialResp.statusCode === 200 && testimonialResp.data) {
    testimonials.push(...testimonialResp.data);
  }

  const clientLogos: ClientLogos[] = [];
  const clientResp = await fetchClientLogos();
  if (
    typeof clientResp !== "string" &&
    clientResp.statusCode === 200 &&
    clientResp.data &&
    clientResp.data.length > 0
  ) {
    clientLogos.push(...clientResp.data);
  }

  const counterValues = {};
  const counterValuesResp = await fetchCounterValues();
  if (
    typeof counterValuesResp !== "string" &&
    counterValuesResp.statusCode === 200 &&
    counterValuesResp.data
  ) {
    // counterValues = counterValuesResp.data
    Object.assign(counterValues, counterValuesResp.data);
  }

  return (
    <>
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
