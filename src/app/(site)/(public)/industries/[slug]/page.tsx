import IndustryDetailContainer from "@/components/ui/sections/industries/industry-details/IndustryDetailContainer";
import { API_Category, API_Req_Params } from "@/interfaces";
import { fetchCategoryDetails } from "@/lib/category-detail/api";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";

// ISR (2026-07-10 — Phase 3 slug batch). This route rendered fully DYNAMICALLY
// (no revalidate + no generateStaticParams → Next keeps no cached copy, so every
// request re-renders). `revalidate = 300` renders each slug once, caches the
// output 5 min, and serves hits from cache with near-zero TTFB (matches the RD
// detail routes + homepage). CRASH-PREFLIGHT: data is fetched via axios (the
// cached pageData → fetchCategoryDetails) with a notFound() guard — no headers()/
// cookies()/getRootUrl() in any render path — so the cacheable render carries
// no DYNAMIC_SERVER_USAGE risk. Reversible — delete the two exports below.
// REVALIDATE BUMP 300s → 86400s / full day (2026-07-30). Industries/[slug] is a
// needs-improvement CrUX cluster (mobile LCP ~2.6s, right at the threshold) with
// only ~25 URLs → low per-URL traffic means the 5-min window left most slugs
// cold on many visits (full axios re-render TTFB), dragging the p75. A full-day
// window keeps them warm at the edge → lower TTFB. Category content isn't
// time-sensitive; admin-save staleness is covered by the manual
// /admin/revalidate path bust until on-demand purge lands
// (project_rd_ondemand_revalidation_deferred). Reversible.
// OLD (preserved per repo rule "never delete old code"):
//   export const revalidate = 300;
export const revalidate = 86400;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[slug]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO slugs at build (build
// stays fast — no enumerating every industry) while flipping the segment into
// ISR mode: `dynamicParams` defaults to true, so the first hit for any slug
// renders on-demand AND caches for `revalidate` seconds. Mirrors
// news-and-articles/[slug]'s `() => []`.
export async function generateStaticParams() {
  return [];
}

const pageData = cache(async (args: API_Req_Params) => {
  try {
    const response = await fetchCategoryDetails(args);
    const isErrorCase =
      response === null ||
      response?.statusCode !== 200 ||
      !response?.data ||
      Object.values(response.data).length === 0;

    if (isErrorCase) {
      return null;
    }

    return response.data;
  } catch (err) {
    console.log(err);
    // OLD (preserved per memory rule): return null;
    // fetchCategoryDetails now throws a plain Error for transient failures
    // (network drop / 5xx) instead of collapsing to null. Don't swallow that
    // back into null here — that would double-collapse it to the same
    // notFound() path as a genuine backend-confirmed absence. Re-throw so it
    // reaches the nearest error.tsx boundary instead.
    throw err;
  }
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Fetch SEO data server-side
  let resp;
  try {
    resp = await pageData({
      body: {
        url: slug,
      },
    });
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }
  const seoData = resp ? resp : undefined;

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

async function IndustryDetailPage({ params }: UrlParams) {
  const { slug } = await params;

  let response;
  try {
    response = await pageData({
      body: {
        url: slug,
      },
    });
  } catch {
    try {
      revalidatePath(`/industries/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (response === null) {
    notFound();
  }
  const categoryDetails: API_Category = response;

  return (
    <>
      <div id="industry-detail-page">
        <IndustryDetailContainer {...categoryDetails} slug={slug} />
      </div>
    </>
  );
}

export default IndustryDetailPage;
