// "use client";

import React from "react";
import dynamic from "next/dynamic";
import BlogDetailBanner from "@/components/ui/sections/blog-detail/Banner";
// 2026-05-11 — LCP Fix 3 (revised): `next/image` re-enabled for direct use
// on the LCP hero image (was commented out in Fix 2 once SocialIcons
// switched to inline-SVG `<Icon>`). The hero now bypasses the `ImageComp`
// client wrapper entirely and renders as a pure server-side `<Image>` —
// see the `<HeroBannerImage>` helper below this import block.
import Image from "next/image";
import RelatedBlogs from "@/components/ui/sections/blog-detail/RelatedBlogs";
import Tags from "@/components/ui/sections/blog-detail/Tags";
// 2026-05-11 — LCP Fix 1: ContactUs is `"use client"` with FormProviderV2 +
// FormV2 + fetchFormDataAPI, and renders below-fold on mobile (sidebar stacks
// under the main blog content at viewport < lg). On the Slow-4G / 4× CPU trace
// of /blog/sulphuric-acid-producers-in-the-world (2026-05-11), the FCP→LCP
// window was bottlenecked by ~750 ms of CPU starvation from below-fold client
// hydration. Loading ContactUs's client bundle inline with the page chunk
// forced its parse+hydrate cost into that window. Dynamic-importing with
// `ssr: true` keeps the SSR'd HTML intact (no SEO/CLS regression — same
// HTML, same dimensions on first paint) but splits the client bundle into
// a separate chunk that hydrates AFTER the LCP image paints. Expected
// LCP delta: −150 to −250 ms mobile (variable by route).
// OLD (preserved per repo convention — "never delete old code"):
//   import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
const ContactUs = dynamic(
  () => import("@/components/ui/sections/blog-detail/ContactUs"),
  { ssr: true },
);
import Icon from "@/components/svgs";
// import LeaveAComment from "@/components/ui/sections/blog-detail/LeaveAComment";
import {
  //  Comments,
  Comment,
} from "@/components/ui/sections/blog-detail/Comments";
// 2026-05-11 — LCP Fix 1: OtherBlogs is `"use client"` and imports Swiper
// (heavy — full carousel runtime + CSS). Renders at topPx ≈ 8722 in the
// 2026-05-11 mobile trace — i.e. ~10 viewports below the fold. The Swiper
// init runs during initial hydration and accounted for several of the 28
// long tasks in the FCP→LCP window. Same pattern as ContactUs above:
// dynamic with `ssr: true` keeps SSR HTML unchanged (no CLS) but splits
// the Swiper client bundle out of the LCP-critical hydration path.
// Expected LCP delta: −200 to −350 ms mobile.
// OLD:
//   import OtherBlogs from "@/components/ui/sections/blog-detail/OtherBlogs";
const OtherBlogs = dynamic(
  () => import("@/components/ui/sections/blog-detail/OtherBlogs"),
  { ssr: true },
);
import { fetchBlogDetails } from "@/lib/blog-detail/api";
// const blogCardGradient = "linear-gradient(90deg, #FFF 33.98%, #EAEEFE 83.54%)";
// const blogIdGradient = "linear-gradient(90deg, #2100FF 0%, #AE0DFF 100%)";
import "./style.css";
import { Blog } from "@/interfaces";
// 2026-05-11 — LCP Fix 3: `ImageComp` is no longer used on this page. The
// hero image now renders through the server-only `<HeroBannerImage>`
// helper (defined below the imports), which calls `next/image` directly
// with server-side structural src validation in place of the client-side
// `onError` fallback the wrapper used to provide. ImageComp remains the
// right choice for non-LCP images elsewhere — this swap is LCP-element-only.
// OLD: import ImageComp from "@/components/ui/common/defaults/ImageComp";
// import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";
import { UrlParams } from "@/types";
import { fetchTagsList } from "@/lib/common/api";
import {
  isArrayValidAndNotEmpty,
  seoImage,
  seoImageObj,
  wrapTagWithContainer,
  pageTemporarilyUnavailable,
} from "@/utils/helpers";
import { cache } from "react";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import Btn from "@/components/ui/common/Btn";
import SharePrintActions from "@/components/ui/common/ShareAndPrint";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateBlogArticleSchema } from "@/lib/seo-data/blogArticleSchema";
// Author Module wiring (2026-06-19 — Blog pass). Same pattern as the news +
// RD pages, only the fetcher differs (GET master/blog/authors/<slug>):
//   `fetchBlogAuthors` → cached, returns null on any failure (so a bad authors
//     response can never break the blog render).
//   `hasPublicProfile` → editorial gate (author_slug + linkedin_url), applied
//     once here at the data boundary.
//   `generateAuthorsPersonSchemas` → Person @graph nodes; their `@id`s feed the
//     blog Article schema's `author` field via authorRefs.
import {
  fetchBlogAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";
import AuthorsSection from "@/components/ui/common/AuthorsSection";

// ========================================
// OPTIMIZATION 1: ISR Caching
// Cache blog pages for 5 minutes (300 seconds)
// ========================================
// REVALIDATE BUMP 300s → 86400s / full day (2026-07-30). Blog content is
// editorial (not time-sensitive like the resource-center price data), so a
// 5-min window bought almost no freshness while (a) forcing frequent background
// regenerations and (b) leaving long-tail slugs — hit less than once per window
// — to serve a COLD cache render (full axios TTFB ~1.5s) on many visits, which
// drags the CrUX LCP p75 up. A full-day window keeps long-tail blog HTML warm
// at the edge → near-zero TTFB on far more visits. Staleness tradeoff is
// covered by the manual /admin/revalidate path tool (bust a specific slug on
// admin-save) until on-demand purge is wired
// (project_rd_ondemand_revalidation_deferred). Per-CWV: helps LCP only via the
// TTFB half — it does NOT fix the image-bound render-delay half (that's the
// `sizes` fix on the hero above). Fully reversible — restore `300` below.
// OLD (preserved per repo rule "never delete old code"):
//   export const revalidate = 300;
export const revalidate = 86400;

// ISR ELIGIBILITY (2026-06-22). `revalidate` ALONE is INERT on a dynamic
// `[slug]` segment — verified on a clean local prod build + `next start` that
// this route served `Cache-Control: private, no-cache, no-store` (no
// `x-nextjs-cache`) and the build table marked it `ƒ (Dynamic)` with a BLANK
// Revalidate column, despite the `revalidate = 300` above. In Next 15 a
// parametric route only becomes ISR-eligible when it ALSO exports
// `generateStaticParams`; without it there is no static-generation pass for the
// cache to attach to, so every request re-renders. Returning `[]` prerenders
// ZERO slugs at build (build stays fast — no enumerating every blog) while
// flipping the segment into ISR mode: `dynamicParams` defaults to true, so the
// first hit for any slug renders on-demand AND caches for `revalidate` seconds.
// Confirmed on the sibling RD routes: route flips to `● (SSG)` and serves
// `s-maxage=300` + `x-nextjs-cache: MISS→HIT`.
export async function generateStaticParams() {
  return [];
}

// ========================================
// OPTIMIZATION 2: React Cache for API Deduplication
// Prevents duplicate API calls between generateMetadata and page component
// ========================================
const getBlogData = cache(async (slug: string) => {
  return await fetchBlogDetails(slug);
});

const getTagsData = cache(async () => {
  return await fetchTagsList({ tag_for: "Blog" });
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Use cached function - shared with page component
  let response;
  try {
    response = await getBlogData(slug);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;

  if (!seoData) return;

  return {
    title: seoData.MetaTitle,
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

const DUMMYBLOGDETAIL = {
  bannerImage: "/blog-detail/blog-detail-banner.webp",
};

const COMMENTS: Comment[] = [];

// ========================================
// OPTIMIZATION 5: Extracted Social Icons Component
// Reduces code duplication and bundle size
// ========================================
// 2026-05-11 — LCP Fix 2: replaced the per-icon `src: "/blog-detail/*.webp"`
// fields with `iconName` references that map into the inline-SVG registry
// at src/components/svgs/index.tsx. The 2026-05-11 Slow-4G / 4× CPU trace
// of /blog/sulphuric-acid-producers-in-the-world (see
// dummy/perf-traces/blog-slug-lcp-analysis-2026-05-11.md §4) showed these
// 4 icons firing as separate `_next/image` round-trips at t≈3970–3975 ms —
// i.e. right inside the FCP→LCP window — taking 615–783 ms each on Slow 4G
// and burning 4 of the 6 HTTP/2 stream slots that the LCP image's preload
// was also trying to use. Inlining as SVG drops 4 round-trips and 4
// connection slots from the critical window.
// OLD (preserved per repo convention — "never delete old code"):
//   src: "/blog-detail/facebook-logo.webp",      // also -twitter-logo-2 / -linkedin- / -whatsapp-
const SOCIAL_ICONS = [
  {
    // 2026-05-11 LCP Fix 2: `iconName` resolves into the inline-SVG
    // registry. The old `src` path is kept commented above each entry so a
    // future reader can trace what the WebP file used to be.
    // OLD: src: "/blog-detail/facebook-logo.webp"
    iconName: "facebook-logo",
    alt: "facebook logo",
    href: "https://www.facebook.com/procurementresourceofficial",
    show: true,
  },
  {
    // OLD: src: "/blog-detail/twitter-logo-2.webp"
    iconName: "twitter-logo",
    alt: "twitter logo",
    href: "https://twitter.com/procurementres",
    show: true,
  },
  {
    // OLD: src: "/blog-detail/linkedin-logo.webp"
    iconName: "linkedin-logo",
    alt: "linkedin logo",
    href: "https://www.linkedin.com/company/procurement-resource-official/",
    show: true,
  },
  {
    // OLD: src: "/blog-detail/whatsapp-logo.webp"
    iconName: "whatsapp-logo",
    alt: "whatsapp logo",
    href: "https://wa.me/?text=Check%20this%20out%20https://www.procurementresource.com",
    show: true,
  },
] as const;

function SocialIcons({ size = 24 }: { size?: number }) {
  // 2026-05-11 — LCP Fix 2: the parent passes `size = 24` for the in-article
  // share row at topPx ≈ 565 and `size = 32` for the bottom-of-page row at
  // topPx ≈ 9602. We translate that into the parent <span> wrapper's
  // Tailwind sizing classes — the inline SVG inside has
  // `className="w-full h-full"` so it fills whatever the span size is.
  // Using a static map (not template-literal class names) so Tailwind's
  // JIT picks up the classes during build.
  const sizeClass = size === 24 ? "w-6 h-6" : "w-8 h-8";

  return (
    <>
      {SOCIAL_ICONS.map(
        (icon, index) =>
          icon.show && (
            <Btn
              key={index}
              href={icon.href}
              pressScale={0.9}
              className="w-full"
              aria-label={icon.alt}
            >
              {/* OLD (replaced 2026-05-11, LCP Fix 2):
                  <Image
                    className={`w-${size === 24 ? 6 : 8} h-${size === 24 ? 6 : 8}`}
                    src={icon.src}
                    alt={icon.alt}
                    width={size}
                    height={size}
                    loading="lazy"
                  />
                  Replaced with the inline-SVG `<Icon>` dispatch so this row
                  costs zero HTTP round-trips at FCP. Brand colours are baked
                  into the SVG paths in `components/svgs/index.tsx` so no
                  Tailwind colour wiring is needed at the call site.
              */}
              <Icon name={icon.iconName} className={sizeClass} />
            </Btn>
          ),
      )}
    </>
  );
}

function BLOGCONTENT({ content }: { content?: string }) {
  const contentWithTableContainer = wrapTagWithContainer(
    (!!content ? content : "") as string,
    "table",
  );

  return (
    <>
      {!!content && (
        <div className="blog-content">
          <div
            className="space-y-4"
            dangerouslySetInnerHTML={{ __html: contentWithTableContainer }}
          />
        </div>
      )}
    </>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// 2026-05-11 — LCP Fix 3: server-side hero-image helper
// ──────────────────────────────────────────────────────────────────────────
// Replaces the `<ImageComp>` wrapper on the LCP element (the blog banner)
// with a direct `next/image` render. Trace evidence and design notes are
// in dummy/perf-traces/blog-slug-lcp-analysis-2026-05-11.md §3 + §5 Fix 3.
//
// Why bypass `ImageComp` for THIS image specifically:
//   1. `ImageComp` is `"use client"` and carries useState(src) + useEffect
//      resync. On the LCP element that hydration step costs ~50–100 ms of
//      main-thread time during the FCP→LCP window — exactly the budget
//      we're trying to free.
//   2. The 2026-05-11 SSR-HTML inspection showed the rendered `<img>`
//      lacks `fetchpriority="high"` and `loading="eager"` even though
//      Next.js DID inject the `<link rel="preload">` (i.e. the priority
//      preload path fires, but the matching img attributes don't make it
//      onto the DOM). Suspected cause is the `useState`-wrapped src
//      interacting with React 19's prop normalization. Switching to a
//      direct `<Image>` removes the wrapper variable entirely and
//      restores the standard Next.js priority-attribute serialization.
//
// Why a SERVER component (no `"use client"` / no `onError`):
//   `onError` is a DOM event handler — it inherently requires client JS
//   and a useState container. That's what we're trying to eliminate. So
//   instead of a runtime error fallback, we do server-side structural
//   validation of `src` BEFORE the `<img>` ever reaches the DOM. For a
//   CMS-driven URL pipeline (admin portal → Next ISR), structural
//   failures (null / "" / wrong type / no extension) are far more common
//   than runtime 404s on existing-looking URLs, so this catches more
//   real-world bad cases than `onError` ever did — with zero client JS.
//
// User-specified validation rules (2026-05-11):
//   - `null` / `undefined`     → fallback
//   - non-string               → fallback
//   - malformed URL            → fallback (must start with "/" or
//                                  "http://" or "https://")
//   - no recognised image ext  → fallback (.jpg / .jpeg / .png / .webp /
//                                  .gif / .avif / .svg — optionally
//                                  followed by a query string)
//   - otherwise                → use src as-is
//
// What this does NOT catch:
//   A `src` that LOOKS valid (string, well-formed URL, has an image
//   extension) but returns 404 at request time. The price of going
//   server-only. If we ever observe broken-image icons in production on
//   this surface, the smallest follow-up is a thin `"use client"` shim
//   purely for `onError` — but that's exactly the cost we just paid to
//   eliminate, so adding it back without evidence would be premature.
//   See `dummy/perf-traces/blog-slug-lcp-analysis-2026-05-11.md §5 Fix 3`
//   for the full tradeoff table.
// ──────────────────────────────────────────────────────────────────────────

const HERO_FALLBACK_SRC = "/no_image_available.jpg";
// Matches a recognised image extension at the END of the URL path,
// optionally followed by a `?` query string or end-of-string. Permits
// uppercase via `i` flag so "FOO.WEBP" still passes (admin portal
// occasionally uppercases extensions on legacy uploads).
const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|avif|svg)(\?|$)/i;
// Matches the URL prefix patterns we allow on `<Image>` — absolute path
// or absolute http(s) URL. Anything else (data: / blob: / relative
// fragments / mailto: typos / etc.) falls through to the fallback.
const VALID_URL_PREFIX_RE = /^(\/|https?:\/\/)/i;

function getValidatedHeroSrc(src: unknown): string {
  // null, undefined, empty string, or any falsy value
  if (!src) return HERO_FALLBACK_SRC;
  // Wrong runtime type — catches the case where the API returns a number,
  // an object envelope, or an array by accident.
  if (typeof src !== "string") return HERO_FALLBACK_SRC;
  // Strip whitespace before checking — admin portal has been known to
  // store padded strings.
  const trimmed = src.trim();
  if (trimmed.length === 0) return HERO_FALLBACK_SRC;
  // Must be an absolute path or an http(s) URL.
  if (!VALID_URL_PREFIX_RE.test(trimmed)) return HERO_FALLBACK_SRC;
  // Must end in a recognised image extension (with optional query
  // string). This catches the common CMS bug of pasting a page URL into
  // the image field.
  if (!IMAGE_EXT_RE.test(trimmed)) return HERO_FALLBACK_SRC;
  return trimmed;
}

type HeroBannerImageProps = {
  src: unknown;
  alt: string;
};

function HeroBannerImage({ src, alt }: HeroBannerImageProps) {
  // Server-side validation runs once at render — the validated value
  // either matches the CMS field or coalesces to the fallback. The
  // `<Image>` below never sees an invalid src, so the broken-image icon
  // is impossible without a runtime 404 (and the structural validation
  // above eliminates the vast majority of real-world bad-src cases).
  const validatedSrc = getValidatedHeroSrc(src);

  return (
    <Image
      src={validatedSrc}
      // 800 × 450 = same dimensions as the previous `<ImageComp>` so the
      // SSR'd `width`/`height` attributes + intrinsic aspect-ratio are
      // unchanged — no CLS impact from this fix.
      width={800}
      height={450}
      alt={alt}
      // Visual classNames preserved verbatim from the previous
      // `<ImageComp>` call so the rendered look is byte-identical.
      className="w-full h-auto object-cover rounded"
      // MOBILE LCP OVER-FETCH FIX (2026-07-30): WITHOUT `sizes`, next/image
      // treats this fixed-`width={800}` image as DENSITY-based and emits a
      // srcset of `w=828 1x, w=1920 2x`. A DPR-2/3 phone then picks the 2x
      // (~1920px) candidate to fill a ~360px mobile slot — a ~25x pixel
      // over-fetch that `priority` faithfully *preloads*, which is exactly why
      // the hero (the mobile LCP element since the 2026-07-06 banner fix) was
      // not painting instantly on a phone. Adding `sizes` flips next/image to a
      // WIDTH-based srcset across next.config `deviceSizes`, so the browser AND
      // the preload pick the smallest candidate that fits the real layout:
      // below `lg` the hero is `col-span-full` (100vw); at `lg+` it's
      // `lg:col-span-8` of a 12-col grid (~66vw). DPR-2 phone drops ~1920px →
      // ~750px (~1/4 the bytes); DPR-3 → ~1080px. Per-CWV: large mobile LCP
      // win; FCP/CLS neutral (same width/height/aspect → no DOM/layout change);
      // TTFB/INP untouched. Fully reversible — delete this one prop line.
      sizes="(min-width: 1024px) 66vw, 100vw"
      // priority={true} drives both the `<link rel="preload">` (which
      // was already firing on the old wrapper — verified in the SSR HTML
      // on 2026-05-11) AND the `fetchpriority="high"` + `loading="eager"`
      // attributes on the rendered `<img>` (which the wrapper was eating
      // — verified missing in the same SSR-HTML inspection). The
      // explicit `fetchPriority` prop below is belt-and-braces — Next 15
      // applies it automatically when priority is true, but stating it
      // explicitly survives any future internal refactor that might
      // tighten which truthy-prop combos trigger the attribute.
      priority={true}
      fetchPriority="high"
    />
  );
}

async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  // const [blogDetail, setBlogDetail] = React.useState(DUMMYBLOGDETAIL);
  const { slug } = await params;

  // ========================================
  // OPTIMIZATION 3: Parallel API Calls with Promise.allSettled
  // Fetch blog data and tags simultaneously for faster loading
  // ========================================
  const results = await Promise.allSettled([
    getBlogData(slug), // Uses cached function - no duplicate call!
    getTagsData(),
    // Author Module (2026-06-19): authors fetched in PARALLEL — depends only on
    // `slug`. Fully fail-soft (handler returns null on any error), so it can't
    // reject this allSettled or break the page; the card just won't render.
    fetchBlogAuthors(slug),
  ]);

  // DOUBLE-COLLAPSE GUARD (transient-vs-genuine-404 fix, 2026-09-08):
  // getBlogData -> fetchBlogDetails can now throw a plain Error for a
  // transient failure (5xx/network — see isTransientApiError). But
  // Promise.allSettled NEVER rejects: it captures any thrown/rejected
  // promise as a "rejected" entry instead of letting it propagate. Without
  // this check that rejection would silently fall through to
  // `response = null` below, hit `if (!blogDetail) notFound()`, and render
  // the exact same hard 404 the fix is meant to prevent — allSettled acts as
  // an implicit double-collapse here, same as a wrapping try/catch would.
  // (2026-09-08) Render the fallback inline rather than throwing — this
  // route is ISR, and a thrown error during on-demand generation does not
  // reach error.tsx (see reports/[slug]/layout.tsx for the full writeup).
  // The other two allSettled entries (tags, authors) are deliberately fail-soft and
  // are NOT rethrown.
  if (results[0].status === "rejected") {
    try {
      revalidatePath(`/blog/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  // Process blog data
  let blogDetail: Blog | undefined = undefined;
  const response = results[0].status === "fulfilled" ? results[0].value : null;
  if (response && response.statusCode === 200 && response.data) {
    blogDetail = response.data;
  }

  // Process tags data
  const tagsResponse2 =
    results[1].status === "fulfilled" ? results[1].value : null;
  const isTagResponseValid =
    tagsResponse2 &&
    tagsResponse2.statusCode === 200 &&
    tagsResponse2.data !== undefined;

  const tags =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse2.data)
      ? tagsResponse2.data
      : null;

  // Visible date under the hero banner (clock icon, no "Published"/"Updated"
  // label beside it — so which of the two dates it carries is a pure editorial
  // choice, not a copy contradiction).
  //
  // 2026-08-26 — switched from `PublishedDate` to `ModifiedDate` (user spec):
  // most posts were written in 2024 but are re-reviewed regularly, and showing
  // the stale original date made evergreen content look abandoned.
  //
  // GUARDED (2026-08-26). `ModifiedDate` is OPTIONAL on the `Blog` interface,
  // and `new Date("")` / `new Date(<unparseable>)` is an Invalid Date whose
  // `.toLocaleDateString()` returns the literal string "Invalid Date" — which
  // would have been printed straight onto the page. Every blog the live API
  // returns today carries a parseable `ModifiedDate` (verified across a sample
  // on 2026-08-26, e.g. "Aug 18, 2026"), so this is belt-and-braces against a
  // single null from the backend, not a bug being fixed. Three-step fallback:
  //   1. `ModifiedDate` — the intended value.
  //   2. `PublishedDate` — the pre-2026-08-26 behaviour, if 1 is missing.
  //   3. the raw string — if the API ever sends a shape `Date` can't parse
  //      (both fields are already human-formatted, e.g. "Aug 18, 2026"), print
  //      it verbatim rather than "Invalid Date". Empty → renders nothing.
  //
  // OLD (pre-2026-08-26, preserved per repo rule "never delete old code"):
  //   const formattedDate = new Date(
  //     blogDetail?.PublishedDate || "",
  //   ).toLocaleDateString("en-US", {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //   });
  // OLD (2026-08-26, unguarded first cut — "Invalid Date" if the field is absent):
  //   const formattedDate = new Date(
  //     blogDetail?.ModifiedDate || "",
  //   ).toLocaleDateString("en-US", { ... });
  const rawBlogDate = blogDetail?.ModifiedDate || blogDetail?.PublishedDate || "";
  const parsedBlogDate = new Date(rawBlogDate);
  const formattedDate = isNaN(parsedBlogDate.getTime())
    ? rawBlogDate
    : parsedBlogDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });

  const relatedBlogs = blogDetail?.relatedBlogs || [];

  const sideRelatedBlogs =
    relatedBlogs.length > 4 ? relatedBlogs.slice(0, 4) : relatedBlogs;
  const otherRelatedBlogs =
    relatedBlogs.length > 4
      ? [...relatedBlogs.slice(4, relatedBlogs.length), ...sideRelatedBlogs]
      : relatedBlogs;

  if (!blogDetail) notFound();

  // Author Module (2026-06-19): pull the authors envelope out of allSettled,
  // then apply the editorial gate ONCE here so the UI card + JSON-LD both
  // consume the same already-filtered array (AuthorsSection never re-filters).
  // null (handler swallowed an error) and an empty post-filter array both flow
  // on as "render nothing": no card, no Person nodes, no shift.
  const authorsEnvelope =
    results[2].status === "fulfilled" ? results[2].value : null;
  const rawAuthors = (authorsEnvelope?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/blog/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blog", url: "blogs" },
    { name: blogDetail.BreadCrumb || blogDetail.BlogTitle || slug, url: `${slug}` },
  ]);

  // Author Module (2026-06-19): standalone Person nodes for each FILTERED
  // author. Empty array when authors is null/empty → spreads as a no-op and
  // authorRefs falls back to the Organization author inside the generator.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page. NOT
  // yet returned by prod (backend ships it later); when absent the schema omits
  // dateModified.
  const jsonDateModified = blogDetail.jsonDateModified || "";

  const blogArticleSchema = generateBlogArticleSchema({
    headline: blogDetail.MetaTitle || blogDetail.BlogTitle,
    description: blogDetail.MetaDescription || blogDetail.ShortDescription,
    url: pageUrl,
    image: blogDetail.BannerImage || blogDetail.CardImage || "",
    datePublished: blogDetail.PublishedDate || "",
    // OLD (bug — used the PUBLISH date as dateModified; preserved per repo rule):
    //   dateModified: blogDetail.PublishedDate || "",
    dateModified: jsonDateModified,
    // Real-author refs → Article.author becomes an array of Person @id refs;
    // empty → generator keeps the prior Organization author.
    authorRefs,
  });

  return (
    <>
      {/* OLD (preserved per repo rule "never delete old code") — @graph before
          the Author Module: just breadcrumb + Article.
          <JsonLdHead data={{ "@context": "https://schema.org", "@graph": [breadcrumbSchema, blogArticleSchema] }} />
          Person nodes spread in so crawlers resolve the `@id` refs that
          blogArticleSchema.author points at; empty → @graph reduces to the
          prior 2-element shape. */}
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbSchema, blogArticleSchema, ...authorPersonSchemas],
        }}
      />
      <div className="relative">
        <BlogDetailBanner
          image={DUMMYBLOGDETAIL.bannerImage}
          breadcrumb={blogDetail?.BreadCrumb}
          h1Text={blogDetail?.BlogTitle}
          authors={authors}
        />
        <div className="stn-pad-x w-full relative z-11 mob-lg:mt-[25px]">
          <h2 className="text-lg md:text-2xl max-md:mt-6 mb-4 md:text-white font-semibold capitalize">
          {/* The Impact of Efficient Market Research on Business Growth */}
          {blogDetail?.BlogTitle}
        </h2>
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
            <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full h-max">
              {/* OPTIMIZATION 4: Priority loading for hero image */}
              {/* 2026-05-11 — LCP Fix 3: switched from <ImageComp> to the
                  server-only <HeroBannerImage> helper defined above. Same
                  rendered DOM (next/image at 800×450, same Tailwind
                  classes), but: (a) zero client-side hydration on the LCP
                  element, (b) priority preload + fetchPriority="high" +
                  loading="eager" all correctly serialised by Next 15, and
                  (c) server-side structural src validation replaces the
                  old `onError` runtime fallback (which required a client
                  wrapper). See the helper's header block above and
                  dummy/perf-traces/blog-slug-lcp-analysis-2026-05-11.md §5
                  Fix 3 for the full rationale.

                  OLD (preserved per repo convention — "never delete old
                  code") — kept the original `<ImageComp>` call here so a
                  future reader can diff the prop surface (className,
                  defaultClassName, etc.):

                  <ImageComp
                    // src={DUMMYBLOGDETAIL.mainImage}
                    src={blogDetail?.BannerImage || ""}
                    width={800}
                    height={450}
                    alt={blogDetail?.BannerAltTag || ""}
                    className="w-full h-auto object-cover rounded"
                    defaultClassName="w-full h-full" //max-h-[300px]
                    priority={true}
                  />
              */}
              <HeroBannerImage
                src={blogDetail?.BannerImage}
                alt={blogDetail?.BannerAltTag || ""}
              />
              <div className="flex  justify-between items-center">
                <div className="flex flex-col md:flex-row gap-4 md:divide-x divide-gray-5 text-black-1">
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="clock1" />
                    {formattedDate}
                  </div>
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="comment" />
                    {/* {DUMMYBLOGDETAIL.comments.length} */}
                    {COMMENTS.length}
                  </div>
                  <SharePrintActions />
                  {/* <button className="flex items-center gap-1 pr-4">
                    <Icon name="share" />
                    Share
                  </button>
                  <button className="flex items-center gap-1 ">
                    <Icon name="print" />
                    Print
                  </button> */}
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <SocialIcons size={24} />
                </div>
              </div>
              {/* <div>{DUMMYBLOGCONTENT}</div> */}
              <div>
                <BLOGCONTENT content={blogDetail?.Description} />
              </div>
              {/* Author Module (2026-06-19): "About the Author" card, placed
                  directly under the blog body inside the left content column —
                  same placement + narrow-column grid breakpoint as the news
                  detail page. `bg-transparent! py-0!` neutralises
                  AuthorsSection's single-author default `bg-gray-1 py-10` so the
                  card sits flush in the content flow (the column's `space-y-4`
                  provides the gap). `gridClassName` keeps the 2 cards stacked
                  until 1500px (this is the narrow `col-span-8` column, not full
                  width). Returns null when `authors` is null/empty → no orphan
                  card, no CLS. */}
              <AuthorsSection
                authors={authors}
                className="bg-transparent! py-0!"
                gridClassName="grid grid-cols-1 min-[1500px]:grid-cols-2 gap-6"
              />
            </div>
            <div className="col-span-full xl:col-span-4 lg:col-span-4">
              <div className="sticky top-0 space-y-4">
                <RelatedBlogs relatedBlogs={sideRelatedBlogs} />
                {tags && tags.length !== 0 && <Tags tags={tags} />}
                <ContactUs title={blogDetail.BlogTitle} />
              </div>
            </div>
          </section>
          <div className="border-t border-b border-gray-iv flex flex-row justify-between items-center gap-4 py-6">
            {/* <div className="bg-purple-1 text-white rounded-[40px] p-[10px_24px] opacity-50 cursor-not-allowed">
              other
            </div>
            <div className="flex flex-row gap-3">
              <SocialIcons size={32} />
            </div> */}
          </div>
          {/* <LeaveAComment /> */}
          {/* <Comments comment={COMMENTS} /> */}
          <OtherBlogs blogs={otherRelatedBlogs} />
        </div>
      </div>
    </>
  );
}

export default BlogDetail;

// import BlogHashtagContainer from "@/components/ui/sections/blog-hashtag/BlogHashtagContainer";
// import { Category } from "@/interfaces";
// import { fetchCategories } from "@/lib/common/api";
// import { UrlParams } from "@/types";
// import { notFound } from "next/navigation";

// async function HashtagBlogs({ params }: UrlParams) {
//   const { slug } = await params;
//   let tag: Category | null = null;
//   const response = await fetchCategories();

//   const validtagLink = !!response
//     ? response.data.filter((tag: Category) => tag.Url === slug)
//     : [];

//   tag = validtagLink.length === 1 ? validtagLink[0] : null;

//   if (!tag) {
//     notFound();
//   }

//   return (
//     <>
//       <BlogHashtagContainer slug={slug} tag={tag} />
//     </>
//   );
// }

// export default HashtagBlogs;
