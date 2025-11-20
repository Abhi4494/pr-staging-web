"use server";
import React from 'react'
import ErrorPage from '@/components/ui/sections/error-404/ErrorPage';
import { fetchSeoData } from '@/lib/seo-data/api';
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
    page_name: "PageNotFound",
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
      index: seoData.IsIndex !== undefined ? !!seoData.IsIndex : true,
      follow: seoData.IsFollow !== undefined ? !!seoData.IsFollow : true,
    },
    other: {
      "meta-tags": seoData.MetaTags || null,
      breadcrumb: seoData.BreadCrumb || "Page Not Found",
    },
  };
}