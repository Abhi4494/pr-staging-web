
// "use client";
import Banner from '@/components/ui/sections/privacy-policy/Banner';
import DataPrp from '@/components/ui/sections/privacy-policy/DataPrP';
import { fetchSeoData } from '@/lib/seo-data/api';
import React from 'react'

export async function generateMetadata() {
  const apiBody = {
    page_name: "PrivacyPolicy",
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

const PrivacyPolicy = () => {
  return (
    <>
      <Banner/>
      <DataPrp/>
    </>
  );
};
export default PrivacyPolicy;