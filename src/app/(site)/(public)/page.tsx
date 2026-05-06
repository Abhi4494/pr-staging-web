import { Suspense } from "react";
import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
// 2026-05-06 — V3-port (homepage SSR/Suspense pass).
// OLD: client-only `HomePageLazySections` wrapped each below-fold section
// in `dynamic({ ssr: false })` + IntersectionObserver. That shipped empty
// HTML below the fold, deferred all data fetching to the client, and the
// late mount-then-fetch pattern was a primary suspect for the desktop
// CLS regression (0.09 → 0.28 in late April 2026) plus a SEO loss.
// NEW: each below-fold section is rendered via an async server wrapper
// inside a <Suspense> boundary — full HTML streams to the browser,
// skeletons reserve the final box, no client-mount thrash.
// import HomePageLazySections from "@/components/ui/sections/homepage/HomePageLazySections";
import {
  UpdateCenterServer,
  OurClientsServer,
  TestimonialCarouselServer,
  ContactSectionServer,
} from "@/components/ui/sections/homepage/ServerSections";
import UpdateCenterSkeleton from "@/components/ui/sections/homepage/skeletons/UpdateCenterSkeleton";
import OurClientsSkeleton from "@/components/ui/sections/homepage/skeletons/OurClientsSkeleton";
import TestimonialCarouselSkeleton from "@/components/ui/sections/homepage/skeletons/TestimonialCarouselSkeleton";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";
// 2026-05-06 — CommodityNewsletter is currently disabled site-wide; keeping
// the import + render call below in commented form so it can be re-enabled
// with a single uncomment when the marketing team gives the green light.
// import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
import { fetchPostProducts } from "@/lib/common/api";
import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
import { fetchMCRReportsList } from "@/lib/mcr/api";
import { fetchPostReportList } from "@/lib/pcr/api";
import { fetchSeoData } from "@/lib/seo-data/api";
import {
  API_COMMODITY_HOME_PAGE,
  API_MCR_Reports_List_TYPE,
  API_PCR_Reports_List_TYPE,
  API_Price_Trend_List_TYPE,
} from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateOrganizationSchema } from "@/lib/seo-data/organizationSchema";

// Revalidate the homepage every 5 minutes (300 seconds) for better performance
export const revalidate = 300;

export async function generateMetadata() {
  const apiBody = {
    page_name: "Home Page",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Procurement Resource",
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

export default async function Home() {
  const body = {
    category_id: "",
    search_text: "",
  };
  const params = {
    page: 1,
    limit: 5,
  };
  const mfgBody = {
    category_id: "",
    search_text: "",
    Url: "whey-manufacturing-plant-project-report,ammonia-manufacturing-plant-project-report,soda-ash-manufacturing-plant-project-report,laminaria-manufacturing-plant-project-report,cresol-manufacturing-plant-project-report",
  };

  // Fetch all data in parallel using Promise.allSettled for resilient error handling
  // This ensures that even if one API fails, others still complete successfully
  const results = await Promise.allSettled([
    fetchCommodityDashboardApi(),
    fetchMCRReportsList(mfgBody),
    fetchPostReportList(body, params),
    fetchPostProducts(params, {
      ...body,
      product_type: "price-trend",
    }),
  ]);

  // Process commodity data
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = results[0].status === "fulfilled" ? results[0].value : null;
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }

  // Process MCR reports
  const mcrReportsList: API_MCR_Reports_List_TYPE[] = [];
  const mcrReportsResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  if (
    mcrReportsResponse &&
    mcrReportsResponse.statusCode === 200 &&
    mcrReportsResponse.data &&
    mcrReportsResponse.data.length > 0
  ) {
    mcrReportsList.push(...mcrReportsResponse.data);
  }

  // Process PCR reports
  const pcrReportsList: API_PCR_Reports_List_TYPE[] = [];
  const pcrResponse =
    results[2].status === "fulfilled" ? results[2].value : null;
  if (
    pcrResponse &&
    typeof pcrResponse === "object" &&
    "data" in pcrResponse &&
    pcrResponse.data &&
    Array.isArray(pcrResponse.data) &&
    pcrResponse.data.length > 0
  ) {
    pcrReportsList.push(...pcrResponse.data);
  }

  // Process price trend products
  const priceTrendProductList: API_Price_Trend_List_TYPE[] = [];
  const priceTrendResponse =
    results[3].status === "fulfilled" ? results[3].value : null;
  if (
    priceTrendResponse &&
    priceTrendResponse.statusCode === 200 &&
    priceTrendResponse.data &&
    priceTrendResponse.data.length > 0
  ) {
    priceTrendProductList.push(...priceTrendResponse.data);
  }

  const reportData = {
    mcrReportsList: mcrReportsList.map((report) => ({
      ...report,
      name: report.ShortTitle,
    })),
    pcrReportsList: pcrReportsList.map((report) => ({
      ...report,
      name: report.ShortName,
    })),
    priceTrendProductList: priceTrendProductList.map((report) => ({
      ...report,
      name: report.Name,
    })),
  };

  const organizationSchema = generateOrganizationSchema();

  console.log("--- Git is Connected---");

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...organizationSchema }} />
      {/* Manual preload for the homepage banner (LCP candidate). Lives here
          rather than in (site)/layout.tsx so it ONLY fires on the homepage.
          HomePageBanner is a client component so Next.js can't auto-inject
          a preload from its <Image priority> at SSR — must be done by hand.
          Moved here 2026-05-04 to stop leaking onto every other public route
          (resource-center/[slug], reports, etc.). */}
      <link
        rel="preload"
        as="image"
        href="/_next/image?url=%2Fhomepage-banner.webp&w=828&q=75"
        imageSrcSet="/_next/image?url=%2Fhomepage-banner.webp&w=640&q=75 640w, /_next/image?url=%2Fhomepage-banner.webp&w=828&q=75 828w, /_next/image?url=%2Fhomepage-banner.webp&w=1200&q=75 1200w, /_next/image?url=%2Fhomepage-banner.webp&w=1920&q=75 1920w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      {/* Above-the-fold — rendered immediately with the initial server response */}
      <HomePageBanner />
      <CommodityDashboard
        commodityData={commodityData}
        reportData={reportData}
      />
      <OurSolutions />

      {/* 2026-05-06 — V3-port (homepage SSR/Suspense pass).
          Below-the-fold sections are now async server components rendered
          inside <Suspense>. Next.js streams the initial chunk (banner +
          commodity dashboard + our solutions) immediately, then flushes each
          section as its server-side fetch resolves. Skeletons reserve the
          final box on first paint so settled content never shifts the layout
          (primary CLS win). SEO bonus: full HTML below the fold is now in
          view-source instead of empty client-mount stubs. */}
      <Suspense fallback={<UpdateCenterSkeleton />}>
        <UpdateCenterServer />
      </Suspense>

      {/* CommodityNewsletter currently disabled site-wide — re-enable by
          uncommenting the import above and the line below. */}
      {/* <CommodityNewsletter /> */}

      <Suspense fallback={<OurClientsSkeleton />}>
        <OurClientsServer />
      </Suspense>

      <Suspense fallback={<TestimonialCarouselSkeleton />}>
        <TestimonialCarouselServer />
      </Suspense>

      {/* ContactSection has no dedicated skeleton — using a sized animate-pulse
          placeholder that matches its rendered height to keep CLS at zero. */}
      <Suspense
        fallback={<div className="animate-pulse bg-gray-2 h-[500px]" />}
      >
        <ContactSectionServer />
      </Suspense>

      {/* WorkWithUs is already a pure server component (no fetches, no hooks),
          so it renders directly with the initial flush — no Suspense needed. */}
      <WorkWithUs />
    </>
  );
}
