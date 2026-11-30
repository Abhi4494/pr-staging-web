"use client";

/**
 * 2026-05-08 — V3-parity port. Pulls the four below-fold homepage sections
 * (UpdateCenter / OurClients / TestimonialCarousel / Contact) into their
 * own client-side JS chunks via `next/dynamic`, separate from the homepage
 * main bundle. Mirrors the V3 file at the same path 1:1.
 *
 * Why this file exists (alongside ServerSections.tsx):
 *   `ServerSections.tsx` is a server-component module (it `await`s backend
 *   fetches inside async functions). Server components cannot call
 *   `next/dynamic` — the dynamic() wrapper must live in a "use client"
 *   module. ServerSections.tsx then imports the Dynamic* re-exports here
 *   and renders them just like the static imports it used before.
 *
 * Why we are NOT passing `ssr: false`:
 *   We want the section HTML to keep streaming in the initial server
 *   response (preserves SEO and the `1ac79c5a` server-rendering pass).
 *   `next/dynamic` defaults to `ssr: true` in App Router — the section is
 *   server-rendered, hydrated client-side; only the *client bundle* is
 *   code-split. So this file is purely a JS-chunking optimization, not an
 *   SSR-toggle.
 *
 * Why `loading: () => null` (and not the chunky Skeleton components):
 *   2026-05-08 Option-C pass — the per-section Suspense fallbacks in
 *   `page.tsx` were demoted from skeleton components to sized empty divs
 *   because the perf trace
 *   (`dummy/Trace-20260508T095220.json`) showed the skeleton DOM driving
 *   a 253 ms above-fold-blocking Layout pass and ballooning the streamed
 *   HTML payload to 312 KB. CLS in that same trace was 0.0002 — the
 *   skeletons were paying for a problem already solved by other means
 *   (banner preload + accurate placeholder min-heights), so removing them
 *   is a pure LCP win at no CLS cost.
 *
 *   The `loading:` callback fires during *client-side hydration* if the
 *   chunk hasn't arrived yet (separate from the server-side Suspense
 *   fallback). For the same Option-C reasoning we keep it minimal here.
 *   The Suspense boundary in `page.tsx` already reserves the layout box.
 *
 * Per-CWV impact of this file (B-step of the B+C combo):
 *   - LCP: small win (homepage main JS chunk is smaller → main thread
 *     parses & hydrates the above-fold sooner)
 *   - TTFB: neutral (server still emits the same HTML)
 *   - FCP: small win (same reason as LCP)
 *   - CLS: neutral (server-rendered HTML unchanged; sized fallback in
 *     page.tsx prevents reserve-box mismatch)
 *   - INP/TTI: small win (less JS in main chunk → faster
 *     interactive-readiness)
 *
 * Rollback: revert `ServerSections.tsx` static imports + delete this
 * file. No call sites elsewhere.
 */

import dynamic from "next/dynamic";

/** Dynamic-import wrapper for UpdateCenter (uses SwiperCarousel + Grid +
 *  Navigation + Pagination + Autoplay modules — non-trivial JS weight). */
export const DynamicUpdateCenter = dynamic(() => import("./UpdateCenter"), {
  // 2026-05-08 — null fallback intentionally; see file-header rationale.
  loading: () => null,
});

/** Dynamic-import wrapper for OurClients (Swiper + Autoplay + FreeMode). */
export const DynamicOurClients = dynamic(() => import("./OurClients"), {
  loading: () => null,
});

/** Dynamic-import wrapper for TestimonialCarousel (also pulls in the
 *  StaticTestimonials inline-skeleton path + Swiper). */
export const DynamicTestimonialCarousel = dynamic(
  () => import("./TestimonialCarousel"),
  {
    loading: () => null,
  },
);

/** Dynamic-import wrapper for ContactSection (full FormProviderV2 +
 *  intl-tel-input chain — the heaviest of the four). */
export const DynamicContactSection = dynamic(() => import("./Contact"), {
  loading: () => null,
});
