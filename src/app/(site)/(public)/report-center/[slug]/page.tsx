import ReportCenterContainer from "@/components/ui/sections/report-center/ReportCenterContainer";
import { API_Category, API_Req_Params } from "@/interfaces";
import { fetchCategoryDetails } from "@/lib/category-detail/api";
import { UrlParams } from "@/types";
import { capitalize, seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React, { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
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
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[slug]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO slugs at build while
// flipping the segment into ISR mode: `dynamicParams` defaults to true, so the
// first hit for any slug renders on-demand AND caches for `revalidate` seconds.
// Mirrors news-and-articles/[slug]'s `() => []`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  let response;
  try {
    response = await pageData({
      body: {
        url: slug,
      },
    });
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (response === null) return;

  const { seoData } = response;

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

const pageData = cache(async (args: API_Req_Params) => {
  try {
    const industryResponse = await fetchCategoryDetails(args);
    const isIndustryErrorCase =
      industryResponse === null ||
      industryResponse?.statusCode !== 200 ||
      !industryResponse?.data ||
      Object.values(industryResponse.data).length === 0;

    if (isIndustryErrorCase) {
      return null;
    }

    const {
      CategoryId,
      CategoryName: name,
      CategoryImage: image,
      Description: description,
      BreadCrumb: breadcrumb,
    } = industryResponse.data as API_Category;

    const {
      MfgMetaTitle: MetaTitle,
      MfgMetaDescription: MetaDescription,
      MfgIsFollow: IsFollow,
      MfgIsIndex: IsIndex,
      MfgMetaKeywords: MetaKeywords,
      MfgCanonicalUrl: CanonicalUrl,
      MfgBreadCrumb: BreadCrumb,
      MfgMetaTags: MetaTags,
    } = industryResponse.data as API_Category;

    const body = {
      category_id: String(CategoryId),
      search_text: "",
    };
    // const params = {
    //   page: 1,
    //   limit: 500,
    // };
    // const reportsResponse = await fetchMCRReportsList(body, params);

    // const isReportsErrorCase =
    //   reportsResponse === undefined ||
    //   reportsResponse === "" ||
    //   reportsResponse?.statusCode !== 200 ||
    //   !Array.isArray(reportsResponse.data) ||
    //   reportsResponse.length === 0;

    return {
      ok: true,
      package: { name, image, description, breadcrumb },
      body,
      seoData: {
        MetaTitle,
        MetaDescription,
        IsFollow,
        IsIndex,
        MetaKeywords,
        CanonicalUrl,
        BreadCrumb,
        MetaTags,
      },
      // reportsData: isReportsErrorCase ? [] : reportsResponse.data,
    };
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

const ReportCenter = async ({ params }: UrlParams) => {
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
      revalidatePath(`/report-center/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (!response) {
    notFound();
  }

  const breadcrumbName = response.package?.name || capitalize(slug.split("-").join(" "));

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Resource Center", href: "resource-center" },
    { name: breadcrumbName, href: `report-center/${slug}` },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <ReportCenterContainer {...response} slug={slug} />
    </>
  );
};

export default ReportCenter;
