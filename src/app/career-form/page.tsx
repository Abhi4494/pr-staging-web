import CareerFormContainer from "@/components/ui/sections/career-form/CareerFormContainer";
import { API_Job_Listing } from "@/interfaces";
import { fetchJobList } from "@/lib/career/api";
import { fetchSeoData } from "@/lib/seo-data/api";
import { seoImage, seoImageObj } from "@/utils/helpers";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "career-form",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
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

  return <div>{<CareerFormContainer jobDetails={jobDetails} />}</div>;
};

export default CareerForm;
