// "use client";
import Banner from "@/components/ui/sections/terms-and-condition/Banner";
import DataTandC from "@/components/ui/sections/terms-and-condition/DataTandC";
import { fetchSeoData } from "@/lib/seo-data/api";
import { seoImage, seoImageObj } from "@/utils/helpers";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "term-and-condition",
  };

  const response = await fetchSeoData(apiBody);

  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (response === null) return;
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

const TermsOfUse = () => {
  return (
    <>
      <Banner />
      <DataTandC />
    </>
  );
};
export default TermsOfUse;
