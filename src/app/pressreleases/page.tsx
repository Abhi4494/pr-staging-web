import PressReleaseContainer from "@/components/ui/sections/press-release/PressReleaseContainer";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "pressreleases",
  };

  const response = await pageSeoData(apiBody);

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

const PressRelease = async () => {
  const apiBody = { slug: "pressreleases" };
  let h1Text = "Press Release";
  let breadCrumb = "Press Release";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "pressreleases" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div className="bg-gray-1">
        <PressReleaseContainer h1Text={h1Text} breadCrumb={breadCrumb} />
      </div>
    </>
  );
};

export default PressRelease;
