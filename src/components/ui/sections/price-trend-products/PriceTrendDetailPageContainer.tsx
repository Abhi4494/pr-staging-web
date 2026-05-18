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
import { API_ProductFaqs } from "@/interfaces";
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
  productFaqs?: API_ProductFaqs[];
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
  productFaqs: API_ProductFaqs[];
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
  productFaqs = [],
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
          productFaqs,
          testimonials,
          clientLogos,
          counterValues,
          seoData
        }}
      >
        {/*
          Sticky orchestration on this route (lg+ only):

          - Banner-wrapper pins the banner at top:0 z:10 once the user
            scrolls past it. `lg:`-gated because below lg the banner is
            tall enough that pinning it would eat most of the viewport.
          - PriceCarousel's inner `main-swiper` column is sticky with a
            default offset of `top-[140px]` (≈ banner height on this
            route at lg+). PriceCarousel exposes a `top` prop so callers
            in other routes can override the offset; this route uses the
            default and doesn't pass `top`.
          - HistoricalNav has its own `sticky top-0 z-20` on its inner
            nav strip (see HistoricalNav.tsx) — its higher z-index lets
            it visually take over the pinned slot when its natural top
            reaches the viewport.
          - Outer scope <div> is the common containing block: it gives
            the sticky wrapper a defined release point at the bottom of
            ProcurementBasement, just before HistoricalNav.

          `url` (slug-without-`-price-trends`) is threaded into Banner so
          the "Enquire for Regular Price" CTA can build the
          /resource-center/{url}-price-trends/pricerequest deep-link
          without re-deriving the slug from useParams().
        */}
        <div>
          <div className="lg:sticky lg:top-0 lg:z-10 flex flex-col">
            <Banner productName={productName ?? ""} heading={heading || ""} seoData={seoData || {}} url={url ?? ""} />
          </div>
          <PriceCarousel description={analyticsDescription ?? ""} />
          <ProcurementBasement />
        </div>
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
