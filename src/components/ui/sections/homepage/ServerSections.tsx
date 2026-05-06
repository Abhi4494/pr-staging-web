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
 * NOTE: We deliberately import the client components statically here
 * (no `next/dynamic` wrapper, no separate `DynamicImports.tsx` layer).
 * The components are server-rendered (no `ssr: false`); their JS lives
 * in the homepage route chunk. This is a simpler import graph and avoids
 * the double-import (dynamic + static) that V3 had.
 */

import { fetchNewsAndArticles } from "@/lib/news-and-articles/api";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import {
  fetchClientLogos,
  fetchTestimonials,
  fetchCounterValues,
} from "@/lib/common/api";
import type { TestimonialApiData } from "./TestimonialCarousel";
// Static imports — single source of truth, no dynamic() layer.
import UpdateCenter from "./UpdateCenter";
import OurClients from "./OurClients";
import TestimonialCarousel from "./TestimonialCarousel";
import ContactSection from "./Contact";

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
