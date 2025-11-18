import Banner from "@/components/ui/sections/pr-services/Banner";
import Services from "@/components/ui/sections/pr-services/Services";
import { fetchSeoData } from "@/lib/seo-data/api";
import React from "react";

export async function generateMetadata() {
  const apiBody = {
    page_name: "AllService",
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

const PrServices = () => {
  return (
    <div>
      <Banner />
      <Services />
    </div>
  );
};

export default PrServices;
