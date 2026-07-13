import IndustryDetailContainer from "@/components/ui/sections/industries/industry-details/IndustryDetailContainer";
import { API_Category, API_Req_Params } from "@/interfaces";
import { fetchCategoryDetails } from "@/lib/category-detail/api";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";

// ISR (2026-07-10 — Phase 3 slug batch). This route rendered fully DYNAMICALLY
// (no revalidate + no generateStaticParams → Next keeps no cached copy, so every
// request re-renders). `revalidate = 300` renders each slug once, caches the
// output 5 min, and serves hits from cache with near-zero TTFB (matches the RD
// detail routes + homepage). CRASH-PREFLIGHT: data is fetched via axios (the
// cached pageData → fetchCategoryDetails) with a notFound() guard — no headers()/
// cookies()/getRootUrl() in any render path — so the cacheable render carries
// no DYNAMIC_SERVER_USAGE risk. Reversible — delete the two exports below.
export const revalidate = 300;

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
    return null;
  }
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Fetch SEO data server-side
  const resp = await pageData({
    body: {
      url: slug,
    },
  });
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

  const response = await pageData({
    body: {
      url: slug,
    },
  });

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
