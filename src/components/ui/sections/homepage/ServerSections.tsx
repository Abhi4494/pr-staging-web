/**
 * Server-side section wrappers for the homepage's below-fold content.
 *
 * 2026-05-06 — Ported from V3 as part of the homepage SSR/Suspense pass
 * that replaces the previous client-only `HomePageLazySections.tsx` (which
 * used `next/dynamic({ ssr: false })` + IntersectionObserver). The old
 * pattern shipped empty HTML below the fold and popped sections in after
 * hydration → contributed to the desktop CLS regression and hurt SEO.
 *
 * Each wrapper here is an **async server component** that:
 *   1. Fetches the section's data on the server (during the request).
 *   2. Passes the resolved data down as `initial*` props to the client
 *      component, which short-circuits its own `useEffect` fetch when
 *      data is supplied.
 *   3. Returns full HTML in the streamed server response — visible in
 *      view-source, indexable by crawlers, and laid out before hydration.
 *
 * In `page.tsx` each wrapper is rendered inside `<Suspense fallback={…}>`.
 * Next.js streams the initial chunk (banner + above-fold) immediately and
 * then flushes each below-fold section as its server fetch resolves —
 * non-blocking, no skeleton-thrash from late client mounts.
 *
 * 2026-05-08 — UPDATE: pivoted to V3 parity. The four below-fold client
 * components are now imported via `next/dynamic` re-exports in
 * `./DynamicImports.tsx` (server-rendered — no `ssr: false`), so each
 * section lives in its own client-side JS chunk and the homepage main
 * bundle shrinks. The earlier "static imports for simpler import graph"
 * note still describes the V2 history but is no longer the current state.
 * See `DynamicImports.tsx` file-header for the full rationale + per-CWV
 * impact + the perf-trace evidence (`dummy/Trace-20260508T095220.json`)
 * that drove the change.
 *
 * `CommodityDashboard` and `CommodityNewsletter` continue to be statically
 * imported — see the import-block comment below for why.
 */

import { fetchNewsAndArticles } from "@/lib/news-and-articles/api";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import {
  fetchClientLogos,
  fetchTestimonials,
  fetchCounterValues,
  fetchPostProducts,
} from "@/lib/common/api";
// 2026-05-07 — Above-fold dashboard fetches relocated from `page.tsx`.
// Centralizing the fetch + response-processing next to the consumer
// (`<CommodityDashboard>`) so `page.tsx` becomes a pure layout file.
// These four imports were previously in page.tsx; moved here verbatim
// so the call signatures and error-handling stay byte-identical.
import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
import { fetchMCRReportsList } from "@/lib/mcr/api";
import { fetchPostReportList } from "@/lib/pcr/api";
import type {
  API_COMMODITY_HOME_PAGE,
  API_MCR_Reports_List_TYPE,
  API_PCR_Reports_List_TYPE,
  API_Price_Trend_List_TYPE,
} from "@/types";
import type { TestimonialApiData } from "./TestimonialCarousel";
// 2026-05-08 — V3-parity: the four BELOW-FOLD sections are now imported
// via `next/dynamic` re-exports in `DynamicImports.tsx` so each lives in
// its own client-side JS chunk instead of bloating the homepage main
// bundle. Server-side rendering is preserved (no `ssr: false`) — the HTML
// in the streamed response is identical, only the client-side JS
// partitioning changes. See DynamicImports.tsx file-header for the full
// rationale + per-CWV impact breakdown. The original static imports are
// kept commented per the "never delete old code" repo rule.
//
// import UpdateCenter from "./UpdateCenter";
// import OurClients from "./OurClients";
// import TestimonialCarousel from "./TestimonialCarousel";
// import ContactSection from "./Contact";
import {
  DynamicUpdateCenter as UpdateCenter,
  DynamicOurClients as OurClients,
  DynamicTestimonialCarousel as TestimonialCarousel,
  DynamicContactSection as ContactSection,
} from "./DynamicImports";
// CommodityDashboard intentionally stays a STATIC import — it is the
// above-the-fold dashboard, code-splitting it would only delay its own
// hydration with no upside. CommodityNewsletter is currently disabled
// site-wide (commented out in page.tsx) so a dynamic split would also
// give zero benefit there.
import CommodityDashboard from "./CommodityDashboard";
import CommodityNewsletter from "./CommodityNewsletter";

/** Number of news+blog pairs interleaved into the Update Center swiper. */
const DEFAULT_SWIPER_LIST_LENGTH = 12;

/**
 * Server wrapper for UpdateCenter.
 *
 * Fetches news + blog lists in parallel, interleaves them into a single
 * swiper list (news → blog → news → blog …), and passes the result as
 * `initialData` so the client component skips its own fetch.
 *
 * Mirrors the client-side build logic in UpdateCenter.tsx exactly, including
 * the .filter guard against missing indices (without it, an undersized
 * response throws on .ArticleID/.BlogID access and propagates to the
 * Suspense boundary's error state).
 */
export async function UpdateCenterServer() {
  // Parallel fetch — Promise.all is fine here; if either rejects we just
  // hand `null` down and the section hides itself client-side.
  const [newsResponse, blogsResponse] = await Promise.all([
    fetchNewsAndArticles(),
    fetchBlogsList(),
  ]);

  let swiperList = null;
  if (
    newsResponse?.statusCode === 200 &&
    blogsResponse?.statusCode === 200 &&
    newsResponse.data &&
    blogsResponse.data
  ) {
    swiperList = Array.from(
      { length: DEFAULT_SWIPER_LIST_LENGTH },
      (_, i) => i,
    )
      // Guard: only build an entry when *both* arrays have an item at index i.
      // Critical because either list may be shorter than DEFAULT_SWIPER_LIST_LENGTH.
      .filter((i) => blogsResponse.data[i] && newsResponse.data[i])
      .map((i) => {
        const blogData = blogsResponse.data[i];
        const newsData = newsResponse.data[i];
        return [
          {
            id: newsData.ArticleID,
            type: "News & Articles" as const,
            title: newsData.Title,
            date: newsData.PublishedDate,
            desc: newsData.ShortDescription,
            image: newsData.CardImage,
            url: newsData.Url,
          },
          {
            id: blogData.BlogID,
            type: "Blogs" as const,
            title: blogData.Title,
            date: blogData.PublishedDate,
            desc: blogData.ShortDescription,
            image: blogData.CardImage,
            url: blogData.Url,
          },
        ];
      })
      .flat();
  }

  return <UpdateCenter initialData={swiperList} />;
}

/**
 * Server wrapper for OurClients.
 *
 * Fetches the client logo list and hands it down as `initialLogos`.
 * If the fetch fails or returns an unexpected shape we pass `undefined`,
 * letting the client component fall back to its own (now-rare) fetch path.
 */
export async function OurClientsServer() {
  const response = await fetchClientLogos();

  let logos = undefined;
  if (response?.statusCode === 200 && Array.isArray(response.data)) {
    logos = response.data;
  }

  return <OurClients initialLogos={logos} />;
}

/**
 * Server wrapper for TestimonialCarousel.
 *
 * Fetches testimonials and maps the API shape (`TestimonialApiData`) to the
 * client shape (`Testimonial`) on the server, so the client component
 * receives ready-to-render data and runs zero client-side mapping.
 */
export async function TestimonialCarouselServer() {
  const response = await fetchTestimonials();

  let testimonials = undefined;
  if (response?.statusCode === 200 && Array.isArray(response.data)) {
    testimonials = response.data.map((d: TestimonialApiData) => ({
      id: d.index,
      name: d.Name,
      role: d.Designation,
      // Same fallback as the original client mapping: anything pointing at
      // localhost (dev-only avatars) gets swapped for the static stock asset.
      image: !d.ImageUrl.includes("localhost")
        ? d.ImageUrl
        : "/common-profile-img.webp",
      message: d.Content,
      date: d.CreatedDate,
    }));
  }

  return <TestimonialCarousel initialTestimonials={testimonials} />;
}

/**
 * Server wrapper for ContactSection.
 *
 * Fetches counter values (Reports / Countries / Industry Experts /
 * Subscribers). Counter *animation* still happens on the client via
 * useInView — only the data fetch moves server-side here.
 */
export async function ContactSectionServer() {
  const response = await fetchCounterValues();

  let counterValues = undefined;
  if (response?.data && typeof response.data === "object") {
    counterValues = response.data;
  }

  return <ContactSection initialCounterValues={counterValues ?? null} />;
}

/**
 * Server wrapper for CommodityDashboard (above-the-fold).
 *
 * 2026-05-07 — The four fetches that previously lived at the top of
 * `page.tsx` were relocated here so the data fetch lives next to its
 * consumer. The page file is now a pure layout/composition root and
 * each section's data dependency is encapsulated in its own server
 * wrapper, mirroring the pattern already used for the below-fold
 * sections in this same file.
 *
 * Important rendering-behavior note (CWV-relevant):
 *   This wrapper is intentionally rendered *without* a <Suspense>
 *   boundary in `page.tsx`. Because it is an async server component,
 *   the parent (`<Home>`) still awaits its promise before flushing the
 *   initial HTML chunk — exactly matching the pre-refactor behavior
 *   where the awaits were inlined in `page.tsx`. So:
 *     - LCP: unchanged (banner is the LCP candidate, still preloaded)
 *     - TTFB: unchanged (same critical path of 4 backend calls)
 *     - CLS: unchanged (dashboard renders pre-hydration as before)
 *
 * Resilience: kept the original `Promise.allSettled` semantics — any
 * single failed fetch degrades gracefully (its slice ends up empty)
 * rather than failing the whole page render.
 */
export async function CommodityDashboardServer() {
  // Body / params previously inlined in `page.tsx`. Identical literals
  // — DO NOT change without confirming the backend contract; the URL
  // CSV under `mfgBody.Url` is hand-curated by the content team and
  // duplicates exist nowhere else in the codebase.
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
    // Url: "whey-manufacturing-plant-project-report,ammonia-manufacturing-plant-project-report,soda-ash-manufacturing-plant-project-report,laminaria-manufacturing-plant-project-report,cresol-manufacturing-plant-project-report",
  };

  // Parallel + resilient: one failure does not poison the others.
  // (Same reason `page.tsx` originally used allSettled here.)
  const results = await Promise.allSettled([
    fetchCommodityDashboardApi(),
    fetchMCRReportsList(mfgBody, params),
    fetchPostReportList(body, params),
    fetchPostProducts(params, {
      ...body,
      product_type: "price-trend",
    }),
  ]);

  // ─── Process commodity dashboard data ────────────────────────────
  // 2026-05-07 — Hardened: also assert `CommodityPriceDatabase` is an
  // array. Without this, an API response shaped like
  //   `{ statusCode: 200, data: { CommodityPriceDatabase: null } }`
  // would propagate `null` into the client component, where the
  // destructure default `CommodityPriceDatabase = []` only fires on
  // `undefined` — `null.length` then crashes the entire above-fold
  // section. Now that this section is rendered inside a <Suspense>
  // boundary in page.tsx (TTFB win), an unguarded throw would bubble
  // to the Suspense boundary's error state instead of just hiding the
  // section. Belt-and-braces guard.
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = results[0].status === "fulfilled" ? results[0].value : null;
  if (
    resp &&
    resp.statusCode === 200 &&
    resp.data &&
    Array.isArray(resp.data.CommodityPriceDatabase)
  ) {
    commodityData = resp.data;
  }

  // ─── Process MCR reports list ────────────────────────────────────
  // 2026-05-07 — Added explicit `Array.isArray` guard. Previously we
  // only checked `data && data.length > 0` — true for a non-empty
  // *string* too, in which case `push(...string)` would have spread
  // into single-character entries and crashed the downstream
  // `.ShortTitle` access. Cheap belt-and-braces against shape drift.
  const mcrReportsList: API_MCR_Reports_List_TYPE[] = [];
  const mcrReportsResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  if (
    mcrReportsResponse &&
    mcrReportsResponse.statusCode === 200 &&
    Array.isArray(mcrReportsResponse.data) &&
    mcrReportsResponse.data.length > 0
  ) {
    mcrReportsList.push(...mcrReportsResponse.data);
  }

  // ─── Process PCR reports list ────────────────────────────────────
  // Extra defensive shape-checking preserved from the original code:
  // `fetchPostReportList` historically returned non-uniform shapes
  // depending on backend version, so the `"data" in pcrResponse` guard
  // is intentional. Do not simplify without verifying the API.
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

  // ─── Process price-trend products ────────────────────────────────
  // 2026-05-07 — Same `Array.isArray` hardening as MCR above.
  const priceTrendProductList: API_Price_Trend_List_TYPE[] = [];
  const priceTrendResponse =
    results[3].status === "fulfilled" ? results[3].value : null;
  if (
    priceTrendResponse &&
    priceTrendResponse.statusCode === 200 &&
    Array.isArray(priceTrendResponse.data) &&
    priceTrendResponse.data.length > 0
  ) {
    priceTrendProductList.push(...priceTrendResponse.data);
  }

  // Map to the consumer-friendly `name` shape that CommodityDashboard
  // expects (it uses `name` for tab labels regardless of source list).
  //
  // 2026-05-07 — `.filter(Boolean)` before each `.map`. If the upstream
  // ever returns a sparse array (a stray `null` / `undefined` slot was
  // observed once for PCR), the `{ ...report, name: report.ShortTitle }`
  // map throws on the null element — `null.ShortTitle` crashes; object
  // spread of `null` itself is a no-op per ES2018 so that part is safe,
  // but the property access is not. Filter is the cheapest guard.
  const reportData = {
    mcrReportsList: mcrReportsList.filter(Boolean).map((report) => ({
      ...report,
      name: report.ShortTitle,
    })),
    pcrReportsList: pcrReportsList.filter(Boolean).map((report) => ({
      ...report,
      name: report.ShortName,
    })),
    priceTrendProductList: priceTrendProductList
      .filter(Boolean)
      .map((report) => ({
        ...report,
        name: report.Name,
      })),
  };

  return (
    <CommodityDashboard commodityData={commodityData} reportData={reportData} />
  );
}

/**
 * Server wrapper for CommodityNewsletter.
 *
 * 2026-05-07 — Added per the homepage SSR pass for *consistency* with
 * the other section wrappers in this file. The newsletter UI does not
 * fetch any data on initial render — its only API call
 * (`fetchQuickFormAPI("newsletter", …)`) lives inside the form-submit
 * click handler in the client component. So this wrapper is
 * deliberately a pure pass-through (no `await`, no `initial*` props).
 *
 * Why bother wrapping it at all?
 *   1. Single import surface: every below-fold section comes from
 *      `ServerSections` — re-enabling the newsletter post-marketing-
 *      sign-off is a one-line uncomment in `page.tsx`, no extra import.
 *   2. Symmetry / discoverability: future contributors looking for
 *      "where is the newsletter rendered" land in the same file as
 *      every other homepage section.
 *   3. Future-proofing: if marketing later wants editions / counts /
 *      A/B copy fetched server-side, the fetch slot already exists
 *      here — no `page.tsx` churn needed.
 *
 * NOTE: CommodityNewsletter is a `"use client"` component (interactive
 * form). Rendering it from a server component is fine — Next.js will
 * ship it as a client island. We are NOT converting it to a server
 * component; we are merely co-locating its render slot.
 */
export function CommodityNewsletterServer() {
  return <CommodityNewsletter />;
}
