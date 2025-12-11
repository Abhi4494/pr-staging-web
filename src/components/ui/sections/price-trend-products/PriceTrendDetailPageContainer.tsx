"use client";
import OurClientsPcr, {
  ClientLogos,
} from "@/components/ui/sections/pcr/OurClientsPcr";
import Banner from "@/components/ui/sections/price-trend-products/Banner";
import HistoricalNav from "@/components/ui/sections/price-trend-products/HistoricalNav";
import PriceCarousel from "@/components/ui/sections/price-trend-products/PriceCarousel";
import ProcurementBasement from "@/components/ui/sections/price-trend-products/ProcurementBasement";
import ProcurementDatabase from "@/components/ui/sections/price-trend-products/ProcurementDatabase";
import RelatedNews from "@/components/ui/sections/price-trend-products/RelatedNews";
// import SubscriptionBanner from "@/components/ui/sections/price-trend-products/SubscriptionBanner";
import SubscriptionPlans from "@/components/ui/sections/price-trends/SubscriptionPlans";
import { API_COUNTER_TYPE, Nullable } from "@/types";
import React from "react";
import { TestimonialApiData } from "../homepage/TestimonialCarousel";

type Props = Nullable<{
  id: number;
  industryId: number;
  productName: string;
  url: string;
  heading: string;
  analyticsDescription: TrustedHTML;
  otherDescription: TrustedHTML;
  category: unknown;
  priceTrendProductDetail: Record<string, unknown>;
  historicalPriceTrend: Record<string, string>[];
  pcrReportList: Record<string, string>[];
  mcrreportList: Record<string, string>[];
  articleList: Record<string, string>[];
  testimonials?: TestimonialApiData[];
  clientLogos?: ClientLogos[];
  counterValues?: API_COUNTER_TYPE;
  seoData?: Record<string, string>;
}>;

type PriceTrendProductDetailContext = Nullable<{
  id: number;
  industryId: number;
  productName: string;
  url: string;
  heading: string;
  analyticsDescription: TrustedHTML;
  otherDescription: TrustedHTML;
  category: unknown;
  priceTrendProductDetail: Record<string, unknown>;
  historicalPriceTrend: Record<string, string>[];
  pcrReportList: Record<string, string>[];
  mcrreportList: Record<string, string>[];
  articleList: Record<string, string>[];
  testimonials: TestimonialApiData[];
  clientLogos: ClientLogos[];
  counterValues: API_COUNTER_TYPE;
  seoData?: Record<string, string>;
}>;

const PriceTrendProduct =
  React.createContext<PriceTrendProductDetailContext | null>(null);

// Custom hook to use the PriceTrendProductDetailContext
export const usePriceTrendProduct = (): PriceTrendProductDetailContext => {
  const context = React.useContext(PriceTrendProduct);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};

function PriceTrendDetailContainer({
  id,
  industryId,
  productName,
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
  testimonials = [],
  clientLogos = [],
  counterValues = null,
  seoData,
}: Props) {
  return (
    <>
      <PriceTrendProduct.Provider
        value={{
          id,
          industryId,
          productName,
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
          testimonials,
          clientLogos,
          counterValues,
          seoData
        }}
      >
        <Banner productName={productName ?? ""} heading={heading || ""} seoData={seoData || {}} />
        <PriceCarousel description={analyticsDescription ?? ""} />
        <ProcurementBasement />
        {/* <SubscriptionBanner /> */}
        <HistoricalNav />
        <SubscriptionPlans url={url ? url : undefined} />
        <RelatedNews />
        <OurClientsPcr />
        <ProcurementDatabase />
      </PriceTrendProduct.Provider>
    </>
  );
}

export default PriceTrendDetailContainer;
