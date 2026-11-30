"use client";
// next/dynamic — used to code-split the two Swiper-bearing sections on this
// route (PriceCarousel + ProcurementDatabase). See the JS action #3 note below.
import dynamic from "next/dynamic";
import OurClientsPcr, {
  ClientLogos,
} from "@/components/ui/sections/pcr/OurClientsPcr";
import Banner from "@/components/ui/sections/price-trend-products/Banner";
// Mobile sticky Enquire-strip (client island, split out of Banner 2026-06-26).
// Rendered explicitly here ONLY on the server-banner path (`banner` prop set),
// since <PriceTrendBanner/> is heading-only. On the fallback path the client
// <Banner> renders its own <BannerEnquireStrip/> internally.
import BannerEnquireStrip from "@/components/ui/sections/price-trend-products/BannerEnquireStrip";
import HistoricalNav from "@/components/ui/sections/price-trend-products/HistoricalNav";
import ProcurementBasement from "@/components/ui/sections/price-trend-products/ProcurementBasement";
// 2026-06-30 (perf/lcp-lab-experiments — JS bundle action #3): PriceCarousel and
// ProcurementDatabase are the ONLY two sections on this route that pull in
// Swiper (~106 KB decoded JS + its CSS). Statically imported here, they dragged
// Swiper into this container's initial client chunk, where PSI counted it under
// "Reduce unused JavaScript" (the carousels sit below the banner/LCP fold). We
// now code-split BOTH via next/dynamic so Swiper lives in its own chunk instead
// of the main container bundle.
//
// ssr STAYS ON (next/dynamic defaults to ssr:true — we deliberately do NOT pass
// ssr:false): the section HTML still streams in the initial server response, so
// the description text + carousel markup are present at first paint — preserving
// SEO and, crucially, AVOIDING the documented ssr:false+IntersectionObserver CLS
// regressor on this site. Only the *client JS chunk* is split out, mirroring the
// approved homepage pattern in homepage/DynamicImports.tsx (loading: () => null,
// ssr left default). Per-CWV expectation matches that file: small LCP/FCP/INP
// win (smaller main chunk → faster above-fold hydration), TTFB + CLS neutral.
//
// Named the consts identically to the old default imports so the JSX below is
// byte-identical — only the import mechanism changed.
// OLD (static imports — preserved per repo "never delete old code" rule):
//   import PriceCarousel from "@/components/ui/sections/price-trend-products/PriceCarousel";
//   import ProcurementDatabase from "@/components/ui/sections/price-trend-products/ProcurementDatabase";
const PriceCarousel = dynamic(
  () => import("@/components/ui/sections/price-trend-products/PriceCarousel"),
  { loading: () => null },
);
const ProcurementDatabase = dynamic(
  () =>
    import("@/components/ui/sections/price-trend-products/ProcurementDatabase"),
  { loading: () => null },
);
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
  // `ptTableData` (2026-07-24 redesign): the new `pt_table_data` API param —
  // the regional-overview / price-table block the backend split out of the old
  // single description. Forwarded straight to PriceCarousel as a prop (like
  // `analyticsDescription` → `description`), where it renders ABOVE the inline
  // Latest Development block and the main description. Optional — legacy /
  // unpopulated products omit it (PriceCarousel skips the empty case).
  ptTableData?: TrustedHTML;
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
  // Server "now" epoch-ms (2026-07-17): the resource-center server pages pass
  // `Date.now()` so the Historical section's rolling-window slice ("show only
  // the last 12 months, rest behind Show More") is computed from ONE stable
  // timestamp. Computing `new Date()` inside the client HistoricalPriceTrend
  // component would let SSR and hydration disagree at day boundaries → subtree
  // re-render on hydration → un-gated layout shift (CLS). Threading a
  // server-frozen value keeps SSR + client byte-identical. Under ISR
  // (revalidate 300s) it refreshes every 5 min — day-granularity is plenty.
  // See HistoricalPriceTrend.tsx (getInitialVisibleCount).
  nowTs?: number;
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
  // Optional SERVER-rendered banner slot (2026-06-26 — LCP fix, Lever B).
  // When provided (by the EN resource-center server page passing
  // <PriceTrendBanner/>), the container renders THIS node instead of the
  // client <Banner> — so the LCP <h1> arrives as zero-JS Server-Component
  // HTML, decoupled from this client tree's hydration. When omitted (the
  // localized resource-center page and /price-trend-products), the container
  // falls back to the client <Banner> exactly as before — byte-identical,
  // unbroken. The interactive mobile sticky strip (BannerEnquireStrip) is
  // rendered by the container separately on the server-banner path (the
  // server banner intentionally omits it). React.ReactNode already includes
  // null, so it sits outside the `Nullable<>` wrapper below.
}> & { banner?: React.ReactNode };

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
  // Mirror of the `Props.nowTs` field (2026-07-17) — exposed on context so
  // HistoricalPriceTrend can read the server "now" without prop-drilling and
  // slice its rolling-window default view. See Props note above.
  nowTs?: number;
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
  // `pt_table_data` (2026-07-24 redesign) — forwarded to PriceCarousel below
  // (rendered above the inline Latest Development block + main description).
  ptTableData,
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
  // Server "now" epoch-ms (2026-07-17) forwarded from the resource-center
  // server page (`nowTs={Date.now()}`). Threaded onto context for the
  // Historical rolling-window slice. See Props/context notes above.
  nowTs,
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
  // Server-rendered banner slot (LCP fix, Lever B). See Props note above.
  // Present → render it + the strip; absent → fall back to client <Banner>.
  banner,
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
          // Server "now" mirrored onto context for HistoricalPriceTrend's
          // rolling-window default slice (2026-07-17).
          nowTs,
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
        {/* LCP fix (2026-06-26, Lever B): when the server page supplies a
            `banner` node (<PriceTrendBanner/>, a Server Component), render it
            here so the LCP <h1> is zero-JS static HTML — NOT part of this
            client tree's hydration. The mobile sticky Enquire-strip is a
            client island rendered alongside it (the server banner is
            heading-only). When `banner` is absent (localized resource-center
            page / /price-trend-products), fall back to the client <Banner>,
            which renders its own strip internally — byte-identical to before. */}
        {banner ? (
          <>
            {banner}
            <BannerEnquireStrip />
          </>
        ) : (
          <Banner
            productName={productName ?? ""}
            heading={heading || ""}
            seoData={seoData || {}}
            url={url ?? ""}
            authors={authors}
          />
        )}
        <PriceCarousel
          description={analyticsDescription ?? ""}
          // `pt_table_data` (2026-07-24) — new API param rendered above the
          // inline Latest Development block + main description in PriceCarousel.
          ptTableData={ptTableData ?? ""}
        />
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
