import SubscribeContainer from "@/components/ui/sections/price-trend-products/subscribe/SubscribeContainer";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
import { AxiosError } from "axios";
import { notFound } from "next/navigation";
import React from "react";
import { cache } from "react";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";

// ISR (2026-07-10 — Phase 2 request-sample batch). This price-request variant
// (/resource-center/<slug>/pricerequest) was rendering fully DYNAMICALLY. Unlike
// the sibling report routes, the parent resource-center/[slug] has NO layout.tsx
// — its `revalidate` + generateStaticParams live on `[slug]/page.tsx`, which
// only cover THAT page's route, not this child route. So this segment needs its
// own two exports to become ISR-eligible; without them it stayed `ƒ (Dynamic)`
// and re-rendered on every hit. `revalidate = 300` caches each rendered page
// for 5 min (matches the parent + homepage).
// CRASH-PREFLIGHT: both generateMetadata and the Subscribe component fetch via
// axios (fetchPostServerPriceTrendsProductDetail, through the cached
// getPriceTrendDetail) and read the env base URL — no headers()/cookies()/
// getRootUrl() — so this render is legally cacheable (no DYNAMIC_SERVER_USAGE
// risk). notFound() still guards a missing/blank product. Reversible — delete
// the two exports to return to dynamic SSR.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is inert on a dynamic `[slug]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO slugs at build (build
// stays fast) while flipping the segment into ISR mode — `dynamicParams`
// defaults to true, so the first hit for any slug renders on-demand AND caches
// for `revalidate` seconds. Mirrors every other RD detail route's `() => []`.
export async function generateStaticParams() {
  return [];
}

// Cached so generateMetadata (below) and the page component share a single
// network round-trip for the same slug per request — mirrors the parent
// resource-center/[slug] route's `getPriceTrendDetail` pattern.
const getPriceTrendDetail = cache(async (slug: string) => {
  const apiBody = { url: slug };
  const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  if (typeof response !== "object" || response?.statusCode !== 200) {
    return null;
  }
  return response.data;
});

// SEO parity with the parent resource-center/[slug] page: this pricerequest
// page must surface the SAME meta data (title, description, canonical,
// keywords, OpenGraph, Twitter) as its parent — the ONLY exception being
// robots, which is forced to noindex + nofollow here so the subscribe/price
// request variant never gets indexed.
export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  let data;
  try {
    data = await getPriceTrendDetail(slug);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  // No data → minimal noindex/nofollow fallback (kept consistent with the
  // page's own notFound() guard below).
  if (!data) {
    return {
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { price_trend_seo_data: seoData } = data;
  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
      robots: {
        index: false,
        follow: false,
      },
    };

  // Canonical for the subscribe/pricerequest variant: the parent canonical with
  // `/pricerequest` appended (defensively stripping a trailing slash first so we
  // don't end up with `…/coal-price-trends//pricerequest`). The previous behaviour
  // — using `seoData.CanonicalUrl` verbatim — pointed at the PARENT URL, which
  // makes this variant invisible/duplicated for SEO crawlers. Per user 2026-05-25:
  // the pricerequest variant should self-canonicalise to its own URL.
  const parentCanonical = (seoData.CanonicalUrl || "").replace(/\/$/, "");
  const pricerequestCanonical = parentCanonical
    ? `${parentCanonical}/pricerequest`
    : seoData.CanonicalUrl;

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: pricerequestCanonical,
    },
    keywords: seoData.MetaKeywords,
    // Exception vs. parent route: always noindex + nofollow here.
    robots: {
      index: false,
      follow: false,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      // Mirror the canonical (parent + "/pricerequest") so OG shares point at
      // the variant they were generated for, not the parent.
      url: pricerequestCanonical,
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

async function Subscribe({ params }: UrlParams) {
  const { slug } = await params;

  let response;
  try {
    response = await getPriceTrendDetail(slug);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(`/resource-center/${slug}/pricerequest`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (
    response === null ||
    typeof response === "string" ||
    response instanceof Error ||
    response instanceof AxiosError
  ) {
    notFound();
  }

  const { price_trend_seo_data: seoData } = response;

  return (
    <>
      <SubscribeContainer
        id={response?.ProductID || NaN}
        productName={response?.Name || slug.split("-").join(" ")}
        slug={slug}
        seoData={seoData}
      />
    </>
  );
}

export default Subscribe;
