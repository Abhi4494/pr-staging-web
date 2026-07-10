import PressReleaseDetailContainer from "@/components/ui/sections/press-release-detail/PressReleaseDetailContainer";
import { fetchPostPricingDetails } from "@/lib/common/api";
import { fetchPressReleaseDetail } from "@/lib/press-release/api";
import { ApiParams, UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";

// ISR (2026-07-10 — Phase 3 slug batch). This route rendered fully DYNAMICALLY
// (no revalidate + no generateStaticParams → Next keeps no cached copy, so every
// request re-renders). `revalidate = 300` renders each slug once, caches the
// output 5 min, and serves hits from cache with near-zero TTFB (matches the RD
// detail routes + homepage). CRASH-PREFLIGHT: data is fetched via axios (the
// cached pageData → fetchPressReleaseDetail + fetchPostPricingDetails) with a
// notFound() guard — no headers()/cookies()/getRootUrl() in any render path — so
// the cacheable render carries no DYNAMIC_SERVER_USAGE risk. Reversible — delete
// the two exports below.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[slug]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO slugs at build (build
// stays fast) while flipping the segment into ISR mode: `dynamicParams` defaults
// to true, so the first hit for any slug renders on-demand AND caches for
// `revalidate` seconds. Mirrors news-and-articles/[slug]'s `() => []`.
export async function generateStaticParams() {
  return [];
}

const pageData = cache(async (params?: ApiParams, signal?: AbortSignal) => {
  try {
    const response = await fetchPressReleaseDetail(params, signal);
    if (
      response.statusCode === 200 &&
      response.data !== undefined &&
      Object.values(response.data).length > 0
    ) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error(
      "No data found or invalid response status:",
      response.message,
    );
    return null;
  } catch (err) {
    console.log(err);
    return null;
  }
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Fetch SEO data server-side
  const apiParams = { slug_url: slug };
  const resp = await pageData(apiParams);
  const seoData = resp ? resp : undefined;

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

async function PressReleaseDetail({ params }: UrlParams) {
  const { slug } = await params;

  // Fetch SEO data server-side
  const apiParams = { slug_url: slug };
  const resp = await pageData(apiParams);

  const pricingResponse = await fetchPostPricingDetails({ price_type: "MRR" });
  const pricingData = Array.isArray(pricingResponse) ? pricingResponse : [];

  if (!resp) {
    notFound();
  }

  return (
    <>
      {/* <div>press release datail page</div> */}
      <PressReleaseDetailContainer {...resp} pricingData={pricingData} />
    </>
  );
}

export default PressReleaseDetail;
