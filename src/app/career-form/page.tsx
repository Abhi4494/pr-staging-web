import CareerFormContainer from "@/components/ui/sections/career-form/CareerFormContainer";
import { API_Job_Listing } from "@/interfaces";
import { fetchJobList } from "@/lib/career/api";
import { seoImage, seoImageObj } from "@/utils/helpers";
import React from "react";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "career-form",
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

const CareerForm = async ({
  searchParams,
}: {
  searchParams: Promise<{ careerId: string | string[] | undefined }>;
}) => {
  const { careerId } = await searchParams;
  const validCareerId = typeof careerId === "string" ? careerId : "";

  const apiBody = {
    search_text: "",
    department_id: "", // pass comman seprated value for multiple
    role_id: "", // pass comman seprated value for multiple
    location_id: "", // pass comman seprated value for multiple
    CareerID: validCareerId, // pass comman seprated value for multiple
  };

  let jobDetails: API_Job_Listing | null = null;
  const response = await fetchJobList(apiBody);
  if (
    response &&
    response.statusCode === 200 &&
    response.data &&
    response.data.length === 1
  ) {
    jobDetails = response.data[0];
  }

  const seoApiBody = { slug: "career-form" };
  let h1Text = "Fill The Form";
  let breadCrumb = "Fill The Form";

  const seoResp = await pageSeoData(seoApiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Career", href: "careers" },
    { name: "Explore Opportunities", href: "explore-opportunities" },
    { name: breadCrumb, href: "career-form" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <CareerFormContainer jobDetails={jobDetails} h1Text={h1Text} breadCrumb={breadCrumb} />
    </>
  );
};

export default CareerForm;
