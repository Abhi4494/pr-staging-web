import Banner from '@/components/ui/sections/data-analytics-automation/Banner';
import DataCards from '@/components/ui/sections/data-analytics-automation/DataCards';
import SupplierDashboard from '@/components/ui/sections/data-analytics-automation/SupplierDashboard';
import { fetchSeoData } from '@/lib/seo-data/api';
import React from 'react'

export async function generateMetadata() {
  const apiBody = {
    slug: "data-analytics-automation",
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
  };
}

const DataAnalyticsAutomation = () => {
  return (
    <div>
      <Banner/>
      <DataCards/>
      <SupplierDashboard/>
    </div>
  );
};

export default DataAnalyticsAutomation;