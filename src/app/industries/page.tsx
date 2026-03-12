import Banner from "@/components/ui/sections/industries/Banner";
import IndusGint from "@/components/ui/sections/industries/IndusGint";
import IndustriesGrid from "@/components/ui/sections/industries/IndustriesGrid";
import { fetchCategories, fetchCounterValues } from "@/lib/common/api";
import { pageSeoData } from "@/utils/api.helpers";
import { API_COUNTER_TYPE } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// import { notFound } from "next/navigation";
import React from "react";


export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "industries",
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

const Industries = async () => {
  const apiBody = { slug: "industries" };
  let h1Text = "Industries We Cater To";
  let breadCrumb = "Industries";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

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
    Object.assign(counterValues, counterValuesResp.data);
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "industries" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <Banner
        counterValues={counterValues as API_COUNTER_TYPE}
        h1Text={h1Text}
        breadCrumb={breadCrumb}
      />
      {!isCategoriesEmpty && <IndustriesGrid categories={categories} />}
      <IndusGint />
    </>
  );
};

export default Industries;
