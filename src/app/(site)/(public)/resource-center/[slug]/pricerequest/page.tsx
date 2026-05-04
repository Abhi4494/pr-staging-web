import SubscribeContainer from "@/components/ui/sections/price-trend-products/subscribe/SubscribeContainer";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import { UrlParams } from "@/types";
import { AxiosError } from "axios";
import { notFound } from "next/navigation";
import React from "react";

export async function generateMetadata() {
  return {
    robots: {
      index: false,
      follow: false,
    },
  };
}

async function Subscribe({ params }: UrlParams) {
  const { slug } = await params;
  const apiBody = {
    url: slug,
  };

  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);

  if (
    typeof response === "string" ||
    response.statusCode !== 200 ||
    response instanceof Error ||
    response instanceof AxiosError
  ) {
    notFound();
  }

  const { price_trend_seo_data: seoData } = response.data;

  return (
    <>
      <SubscribeContainer
        id={response?.data?.ProductID || NaN}
        productName={response?.data?.Name || slug.split("-").join(" ")}
        slug={slug}
        seoData={seoData}
      />
    </>
  );
}

export default Subscribe;
