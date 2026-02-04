import Banner from "@/components/ui/sections/industries/Banner";
import IndusGint from "@/components/ui/sections/industries/IndusGint";
import IndustriesGrid from "@/components/ui/sections/industries/IndustriesGrid";
import { fetchCategories, fetchCounterValues } from "@/lib/common/api";
import { fetchSeoData } from "@/lib/seo-data/api";
import { API_COUNTER_TYPE } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
// import { notFound } from "next/navigation";
import React from "react";


export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "industries",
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

const Industries = async () => {
  const response = await fetchCategories();
  const categories = Array.isArray(response.data) ? response.data : [];
  const isCategoriesEmpty = categories.length === 0;

  const counterValues = {};
  const counterValuesResp = await fetchCounterValues();
  if (
    typeof counterValuesResp !== "string" &&
    counterValuesResp.statusCode === 200 &&
    counterValuesResp.data
  ) {
    // counterValues = counterValuesResp.data
    Object.assign(counterValues, counterValuesResp.data);
  }

  return (
    <>
      <Banner counterValues={counterValues as API_COUNTER_TYPE} />
      {!isCategoriesEmpty && <IndustriesGrid categories={categories} />}
      <IndusGint />
    </>
  );
};

export default Industries;
