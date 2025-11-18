// "use client";
import Banner from '@/components/ui/sections/terms-and-condition/Banner';
import DataTandC from '@/components/ui/sections/terms-and-condition/DataTandC';
import { fetchSeoData } from '@/lib/seo-data/api';
import React from 'react'

export async function generateMetadata() {
  const apiBody = {
    page_name: "TermandCondition",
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
  };
}

const TermsOfUse = () => {
  return (
    <>
      <Banner/>
      <DataTandC/>
    </>
  );
};
export default TermsOfUse;