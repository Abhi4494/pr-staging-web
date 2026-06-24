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
import { Author } from "@/lib/author/api";
import type { PriceTrendsStaticWords } from "@/lib/price-trends/lang";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";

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
  // "Last Updated" badge (2026-05-12): server-fetched `ModifiedDate` from
  // the price-trend product payload, threaded through to PriceCarousel via
  // context. Falsy → badge does not render (see PriceCarousel.tsx).
  modifiedDate?: string;
  // "Latest Developments" card (2026-05-28): server-fetched news list
  // for the right-column card. Shape mirrors the API envelope's `data`
  // array — each item has { id, heading, description, publish_date,
  // source }. Threaded onto context so LatestDevelopments.tsx can read
  // it without explicit prop drilling. Empty array → card does not
  // render (gated inside the component).
  latestNews?: Array<Record<string, string | null>>;
  authors?: Author[] | null;
  staticWords?: PriceTrendsStaticWords;
  // Language of the rendering route. EN (default/omitted) keeps the
  // un-prefixed /resource-center/{slug} deep-links on the page's CTAs
  // (Banner, PriceCarousel, ProcurementBasement); a non-EN code makes those
  // CTAs resolve to the localized /{lang}/resource-center/{slug}/pricerequest
  // path. Passed down from the localized detail page; omitted by the EN page.
  langCode?: PriceTrendsLangCode;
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
  // Mirror of the `Props.modifiedDate` field — exposed on the context so
  // PriceCarousel (and any future consumer) can pull it without further
  // prop-drilling. See usePriceTrendProduct() consumers.
  modifiedDate?: string;
  // Mirror of the `Props.latestNews` field (2026-05-28). Exposed on
  // the context so the new LatestDevelopments.tsx component (rendered
  // inside the CustomCarouselProduct subtree) can read the array
  // without further prop-drilling, same pattern as `clientLogos` and
  // `testimonials`. Defaults to `[]` in the provider value below.
  latestNews?: Array<Record<string, string | null>>;
  authors?: Author[] | null;
  staticWords?: PriceTrendsStaticWords;
  // Mirror of the `Props.langCode` field — exposed on the context so the
  // page's CTA components (Banner / PriceCarousel / ProcurementBasement) can
  // localize their pricerequest deep-links without further prop-drilling.
  langCode?: PriceTrendsLangCode;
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
  // "Last Updated" badge (2026-05-12): forwarded from the server page
  // (resource-center/[slug]/page.tsx) where it was pulled off the API
  // payload as `ModifiedDate`. Threaded straight onto context so
  // PriceCarousel can read it without explicit prop wiring.
  modifiedDate,
  // "Latest Developments" card (2026-05-28): forwarded from the
  // server page where it was extracted from the
  // `product/price-trend/latest-news/list` envelope. Defaults to `[]`
  // so consumers can `latestNews.length > 0` gate without optional-
  // chaining everywhere.
  latestNews = [],
  authors = null,
  staticWords,
  // Forwarded from the localized detail page so the page CTAs build localized
  // /{lang}/…/pricerequest deep-links. Omitted by the EN page → defaults to
  // EN inside each CTA (un-prefixed path). See langCode note on Props above.
  langCode,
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
          seoData,
          // Mirror onto context (see context-type comment above).
          modifiedDate,
          // Mirror of latestNews onto context (2026-05-28) — picked up
          // by the new LatestDevelopments.tsx card in the sticky right
          // column. Same pattern as clientLogos / testimonials above.
          latestNews,
          authors,
          staticWords,
          // Mirror onto context for the CTA components (see langCode note).
          langCode,
        }}
      >
        {/*
          `url` (slug-without-`-price-trends`) is threaded into Banner so
          the "Enquire for Regular Price" CTA can build the
          /resource-center/{url}-price-trends/pricerequest deep-link
          without re-deriving the slug from useParams().

          (NOTE — 2026-05-12: the lg+ sticky-banner orchestration that
          previously wrapped Banner in `lg:sticky lg:top-0 lg:z-10` and
          paired with a mobile-compact fixed bar inside Banner.tsx has
          been REMOVED per stakeholder ask. See Banner.tsx for the
          companion revert. Banner now renders as a normal in-flow
          section with no pin behavior on any breakpoint.)
        */}
        <Banner
          productName={productName ?? ""}
          heading={heading || ""}
          seoData={seoData || {}}
          url={url ?? ""}
          authors={authors}
        />
        <PriceCarousel description={analyticsDescription ?? ""} />
        <ProcurementBasement />
        {/* <SubscriptionBanner /> */}
        <HistoricalNav />
        <SubscriptionPlans
          url={url ? url : undefined}
          staticWords={staticWords}
          langCode={langCode ?? undefined}
        />
        <RelatedNews />
        <OurClientsPcr ourClientText={staticWords?.our_clients} />
        <ProcurementDatabase />
      </PriceTrendProduct.Provider>
    </>
  );
}

export default PriceTrendDetailContainer;
