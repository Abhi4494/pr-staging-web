import Banner from "@/components/ui/sections/digital-solutions/Banner";
import ComingSoon from "@/components/ui/sections/digital-solutions/ComingSoon";
import DgInforCard from "@/components/ui/sections/digital-solutions/DgInforCard";
import { fetchSeoData } from "@/lib/seo-data/api";
import React from "react";

export async function generateMetadata() {
  const apiBody = {
    slug: "digital-solutions",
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

const DigitalSolutions = () => {
  return (
    <div>
      <Banner />
      <DgInforCard />
      <ComingSoon />
    </div>
  );
};

export default DigitalSolutions;
