import { Suspense } from "react";
// 2026-05-07 — CommodityDashboard direct import retired in favour of its
// server wrapper (`CommodityDashboardServer`) below — the wrapper owns the
// 4 above-fold fetches that used to live in this file. Kept the original
// import line commented for traceability / quick rollback.
// import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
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
//
// 2026-05-07 — Above-fold dashboard now also goes through ServerSections
// (`CommodityDashboardServer`). Newsletter wrapper added too so the
// re-enable is a single-line uncomment when marketing greenlights it.
import {
  UpdateCenterServer,
  OurClientsServer,
  TestimonialCarouselServer,
  ContactSectionServer,
  CommodityDashboardServer,
  // CommodityNewsletterServer,
} from "@/components/ui/sections/homepage/ServerSections";
// 2026-05-07 — Skeleton for the above-fold dashboard. Was rendered
// inside <Suspense> for TTFB; see the call-site comment for rationale
// + the CLS trade-off + how the skeleton was sized to mitigate it.
// 2026-05-08 — Suspense boundary removed (see call-site rationale in
// JSX below). Import kept commented for the single-line rollback path
// rather than deleted, per repo convention.
// import CommodityDashboardSkeleton from "@/components/ui/sections/homepage/skeletons/CommodityDashboardSkeleton";
// 2026-05-08 — Skeleton imports parked. Per the Option-C pass (see JSX
// comments below), the per-section Suspense fallbacks are now sized empty
// divs rather than the chunky skeleton components. Imports kept commented
// rather than deleted so re-enabling any individual fallback is one line.
// import UpdateCenterSkeleton from "@/components/ui/sections/homepage/skeletons/UpdateCenterSkeleton";
// import OurClientsSkeleton from "@/components/ui/sections/homepage/skeletons/OurClientsSkeleton";
// import TestimonialCarouselSkeleton from "@/components/ui/sections/homepage/skeletons/TestimonialCarouselSkeleton";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";
// 2026-05-06 — CommodityNewsletter is currently disabled site-wide; keeping
// the import + render call below in commented form so it can be re-enabled
// with a single uncomment when the marketing team gives the green light.
// 2026-05-07 — Now fronted by `CommodityNewsletterServer` (see
// ServerSections imports above) instead of the raw client component.
// import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
//
// 2026-05-07 — The four data-fetch imports below moved into
// `ServerSections.tsx` along with the call sites. Left here as a
// breadcrumb so anyone tracing imports finds the new location quickly.
// import { fetchPostProducts } from "@/lib/common/api";
// import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
// import { fetchMCRReportsList } from "@/lib/mcr/api";
// import { fetchPostReportList } from "@/lib/pcr/api";
import { fetchSeoData } from "@/lib/seo-data/api";
// 2026-05-07 — API_* type imports retired here; the typings now live
// next to the fetch logic in `ServerSections.tsx`. Page no longer
// touches these shapes directly.
// import {
//   API_COMMODITY_HOME_PAGE,
//   API_MCR_Reports_List_TYPE,
//   API_PCR_Reports_List_TYPE,
//   API_Price_Trend_List_TYPE,
// } from "@/types";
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
  if (!seoData) return;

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
  // ─────────────────────────────────────────────────────────────────
  // 2026-05-07 — Above-fold dashboard data block RELOCATED.
  //
  // The full body / params / mfgBody / Promise.allSettled / response-
  // processing / reportData-mapping block that used to live here moved
  // into `CommodityDashboardServer` in
  //   src/components/ui/sections/homepage/ServerSections.tsx
  //
  // Behavior is preserved exactly — same parallel allSettled, same
  // shape guards, same `name` mapping. Page-level await timing is
  // unchanged because `<CommodityDashboardServer/>` is itself an async
  // server component (no Suspense around it), so `<Home>` still waits
  // for those four fetches before flushing the initial chunk.
  //
  // Old block kept commented (per "never delete old code" rule) so the
  // diff is reversible without a git checkout if the new wrapper ever
  // needs to be unwound in a hurry:
  //
  //   const body = { category_id: "", search_text: "" };
  //   const params = { page: 1, limit: 5 };
  //   const mfgBody = {
  //     category_id: "",
  //     search_text: "",
  //     Url: "whey-manufacturing-plant-project-report,ammonia-manufacturing-plant-project-report,soda-ash-manufacturing-plant-project-report,laminaria-manufacturing-plant-project-report,cresol-manufacturing-plant-project-report",
  //   };
  //   const results = await Promise.allSettled([
  //     fetchCommodityDashboardApi(),
  //     fetchMCRReportsList(mfgBody),
  //     fetchPostReportList(body, params),
  //     fetchPostProducts(params, { ...body, product_type: "price-trend" }),
  //   ]);
  //   let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  //   const resp = results[0].status === "fulfilled" ? results[0].value : null;
  //   if (resp && resp.statusCode === 200 && resp.data) commodityData = resp.data;
  //   const mcrReportsList: API_MCR_Reports_List_TYPE[] = [];
  //   const mcrReportsResponse =
  //     results[1].status === "fulfilled" ? results[1].value : null;
  //   if (
  //     mcrReportsResponse &&
  //     mcrReportsResponse.statusCode === 200 &&
  //     mcrReportsResponse.data &&
  //     mcrReportsResponse.data.length > 0
  //   ) {
  //     mcrReportsList.push(...mcrReportsResponse.data);
  //   }
  //   const pcrReportsList: API_PCR_Reports_List_TYPE[] = [];
  //   const pcrResponse =
  //     results[2].status === "fulfilled" ? results[2].value : null;
  //   if (
  //     pcrResponse &&
  //     typeof pcrResponse === "object" &&
  //     "data" in pcrResponse &&
  //     pcrResponse.data &&
  //     Array.isArray(pcrResponse.data) &&
  //     pcrResponse.data.length > 0
  //   ) {
  //     pcrReportsList.push(...pcrResponse.data);
  //   }
  //   const priceTrendProductList: API_Price_Trend_List_TYPE[] = [];
  //   const priceTrendResponse =
  //     results[3].status === "fulfilled" ? results[3].value : null;
  //   if (
  //     priceTrendResponse &&
  //     priceTrendResponse.statusCode === 200 &&
  //     priceTrendResponse.data &&
  //     priceTrendResponse.data.length > 0
  //   ) {
  //     priceTrendProductList.push(...priceTrendResponse.data);
  //   }
  //   const reportData = {
  //     mcrReportsList: mcrReportsList.map((r) => ({ ...r, name: r.ShortTitle })),
  //     pcrReportsList: pcrReportsList.map((r) => ({ ...r, name: r.ShortName })),
  //     priceTrendProductList: priceTrendProductList.map((r) => ({ ...r, name: r.Name })),
  //   };
  // ─────────────────────────────────────────────────────────────────

  const organizationSchema = generateOrganizationSchema();

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...organizationSchema }} />
      {/* 2026-06-09 — Manual banner preload REMOVED (redundant).
          The original premise (lines below, kept per "never delete old code")
          was that HomePageBanner being a client component meant Next.js could
          NOT auto-inject a preload from its <Image priority> at SSR, so we hand-
          rolled a <link rel=preload>. That premise is FALSE in Next 15.3 /
          React 19: <Image priority> calls ReactDOM.preload() during the SERVER
          render of the client component, so Next already emits its own
          banner preload in <head> — verified in the Vercel HTML on 2026-06-09:
          TWO identical banner preloads were present (next/image's auto one,
          href-less + imageSrcSet, AND our manual one). The manual link was
          therefore pure duplication + a hand-synced srcset/quality maintenance
          hazard (it had already drifted: the pre-2026-06-09 version was missing
          1080w). next/image's auto-preload always mirrors the <img> srcset
          exactly (same deviceSizes, same q=50 from <Image quality={50}>) and
          carries fetchPriority="high" — so removing ours loses nothing.
          Network trace confirmed the banner request still resolves to
          priority=High after removal (the LCP image was already a 1.6 KiB AVIF
          post-q50). Per-CWV impact: LCP/CLS/FCP/TTFB/INP all neutral — one
          duplicate <head> link removed, zero change to what the browser fetches.

          Old code (the original manual preload, last carrying the 2026-06-09
          q50 + full-deviceSizes-srcset fix) kept commented for one-block
          rollback if next/image ever stops auto-preloading a priority client-
          component image:

          <link
            rel="preload"
            as="image"
            href="/_next/image?url=%2Fhomepage-banner.webp&w=828&q=50"
            imageSrcSet="/_next/image?url=%2Fhomepage-banner.webp&w=384&q=50 384w, /_next/image?url=%2Fhomepage-banner.webp&w=430&q=50 430w, /_next/image?url=%2Fhomepage-banner.webp&w=640&q=50 640w, /_next/image?url=%2Fhomepage-banner.webp&w=750&q=50 750w, /_next/image?url=%2Fhomepage-banner.webp&w=768&q=50 768w, /_next/image?url=%2Fhomepage-banner.webp&w=828&q=50 828w, /_next/image?url=%2Fhomepage-banner.webp&w=1080&q=50 1080w, /_next/image?url=%2Fhomepage-banner.webp&w=1200&q=50 1200w, /_next/image?url=%2Fhomepage-banner.webp&w=1920&q=50 1920w, /_next/image?url=%2Fhomepage-banner.webp&w=2048&q=50 2048w, /_next/image?url=%2Fhomepage-banner.webp&w=3840&q=50 3840w"
            imageSizes="100vw"
            fetchPriority="high"
          />

          ORIGINAL premise comment (pre-2026-06-09), preserved verbatim:
          // Manual preload for the homepage banner (LCP candidate). Lives here
          // rather than in (site)/layout.tsx so it ONLY fires on the homepage.
          // HomePageBanner is a client component so Next.js can't auto-inject
          // a preload from its <Image priority> at SSR — must be done by hand.
          // Moved here 2026-05-04 to stop leaking onto every other public route
          // (resource-center/[slug], reports, etc.). */}
      {/* Above-the-fold — rendered immediately with the initial server response */}
      <HomePageBanner />
      {/* 2026-05-08 — REMOVED <Suspense> wrapper around CommodityDashboardServer.
          Diagnosis from mobile perf trace dummy/Trace-20260508T095220.json:
          - LCP candidate (banner IMG) was image-loaded by 2729ms but first
            paint slipped to 3456ms — a 727ms gap.
          - The 727ms gap was dominated by a single 253ms Layout pass at
            3135ms + a 330ms RunTask at 3095ms. The Layout pass was the
            renderer composing the CommodityDashboardSkeleton (above-fold,
            chunky multi-card grid w/ min-h-[450px]) and then having to
            re-flow when the real dashboard streamed in to replace it.
          - Above-the-fold Suspense forces the browser to lay out a placeholder
            and *then* re-lay the real content. Below-the-fold this is fine
            (the user can't see the swap), but for content that gates LCP it
            doubles the layout work right before the paint we're trying to
            ship fast.
          - The wrapper is itself an async server component, so removing the
            Suspense boundary means <Home> simply awaits its 4 backend fetches
            (Promise.allSettled inside the wrapper, unchanged) before flushing
            the initial chunk. TTFB rises by ~the slowest of those 4 fetches,
            but LCP wins back more than that because the paint is no longer
            held by the skeleton-then-real layout pass + the smaller initial
            HTML payload (~50KB skeleton DOM removed).

          Per-CWV impact:
          - LCP: improvement (target metric — see trace evidence above)
          - TTFB: small regression (was streaming, now gated by 4 fetches —
            same as the pre-942b4462 inlined-await baseline)
          - FCP: improvement (same path as LCP)
          - CLS: improvement (no skeleton→content swap above the fold)
          - INP/TTI: neutral

          Old block kept commented (per "never delete old code" rule):

          <Suspense fallback={<CommodityDashboardSkeleton />}>
            <CommodityDashboardServer />
          </Suspense>
      */}
      <CommodityDashboardServer />
      <OurSolutions />

      {/* 2026-05-06 — V3-port (homepage SSR/Suspense pass).
          Below-the-fold sections are now async server components rendered
          inside <Suspense>. Next.js streams the initial chunk (banner +
          commodity dashboard + our solutions) immediately, then flushes each
          section as its server-side fetch resolves. Skeletons reserve the
          final box on first paint so settled content never shifts the layout
          (primary CLS win). SEO bonus: full HTML below the fold is now in
          view-source instead of empty client-mount stubs.

          2026-05-08 — Option-C pass. The per-section Suspense `fallback`s
          were demoted from full skeleton components to sized empty divs.
          Trace evidence (`dummy/Trace-20260508T095220.json`):
            • LCP image was loaded at 2729 ms but first paint slipped to
              3456 ms — a 727 ms gap.
            • In that gap a single 253 ms Layout pass at 3135 ms composed
              the chunky skeleton DOM that streamed *before* the real
              section HTML, then re-flowed when the swap happened.
            • Streamed HTML payload was 312 KB (3-4× a normal homepage),
              dominated by the skeleton + real-content double-emit that
              the Suspense streaming protocol produces per boundary.
            • CLS in that same trace was 0.0002 — meaning the skeletons'
              CLS-protection job is already done by other means (banner
              preload + accurate fallback min-heights), so removing the
              skeleton bodies is a pure LCP win at no CLS cost.
          The sized empty divs below preserve the layout-reservation that
          the skeletons used to provide (per-section min-heights matched
          to production-measured swiper heights — see the dropped
          skeleton files for the measurement table) without paying the
          skeleton DOM weight. The original skeleton-fallback Suspenses
          are kept commented for the single-revert rollback path. */}
      {/*
      <Suspense fallback={<UpdateCenterSkeleton />}>
        <UpdateCenterServer />
      </Suspense>
      */}
      <Suspense fallback={<div aria-hidden className="min-h-[510px]" />}>
        <UpdateCenterServer />
      </Suspense>

      {/* CommodityNewsletter currently disabled site-wide — re-enable by
          uncommenting the named import (`CommodityNewsletterServer`) in
          the ServerSections import block above AND the line below.
          2026-05-07 — Now goes through the server wrapper; the wrapper
          itself is a pass-through (no fetch) — see the wrapper comment
          in ServerSections.tsx for the rationale. */}
      {/* <CommodityNewsletterServer /> */}

      {/*
      <Suspense fallback={<OurClientsSkeleton />}>
        <OurClientsServer />
      </Suspense>
      */}
      <Suspense fallback={<div aria-hidden className="min-h-[280px]" />}>
        <OurClientsServer />
      </Suspense>

      {/*
      <Suspense fallback={<TestimonialCarouselSkeleton />}>
        <TestimonialCarouselServer />
      </Suspense>
      */}
      <Suspense fallback={<div aria-hidden className="min-h-[490px]" />}>
        <TestimonialCarouselServer />
      </Suspense>

      {/* ContactSection has no dedicated skeleton — using a sized empty
          placeholder that matches its rendered height to keep CLS at zero.
          2026-05-08 — Demoted `animate-pulse bg-gray-2` to a plain sized
          div for parity with the other three Option-C fallbacks above. */}
      <Suspense fallback={<div aria-hidden className="min-h-[500px]" />}>
        <ContactSectionServer />
      </Suspense>

      {/* WorkWithUs is already a pure server component (no fetches, no hooks),
          so it renders directly with the initial flush — no Suspense needed. */}
      <WorkWithUs />
    </>
  );
}
