import PressReleaseContainer from "@/components/ui/sections/press-release/PressReleaseContainer";
import { fetchSeoData } from "@/lib/seo-data/api";
import { seoImage, seoImageObj } from "@/utils/helpers";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const PressRelease = async () => {
  return (
    <div className="bg-gray-1">
      <PressReleaseContainer />
    </div>
  );
};

export default PressRelease;

export async function generateMetadata() {
  const apiBody = {
    slug: "pressreleases",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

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
