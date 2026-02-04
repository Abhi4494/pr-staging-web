"use server";
import React from "react";
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";
import { fetchSeoData } from "@/lib/seo-data/api";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const ErrorSec = () => {
  return (
    <>
      <ErrorPage />
    </>
  );
};

export default ErrorSec;

export async function generateMetadata() {
  const apiBody = {
    slug: "pagenotfound",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Page Not Found",
    description: seoData.MetaDescription || "Page Not Found",
    alternates: {
      canonical: seoData.CanonicalUrl || "/pagenotfound",
    },
    keywords: seoData.MetaKeywords || "Page Not Found",
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags || null,
      breadcrumb: seoData.BreadCrumb || "Page Not Found",
    },
  };
}
