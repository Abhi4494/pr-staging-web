import IndustryDetailContainer from "@/components/ui/sections/industries/industry-details/IndustryDetailContainer";
import { API_Category, API_Req_Params } from "@/interfaces";
import { fetchCategoryDetails } from "@/lib/category-detail/api";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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

  if (seoData === undefined) return;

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
