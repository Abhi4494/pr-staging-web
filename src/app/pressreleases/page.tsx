import PressReleaseContainer from "@/components/ui/sections/press-release/PressReleaseContainer";
import { fetchSeoData } from "@/lib/seo-data/api";
import React from "react";


const PressRelease = async () => {
  return (
    <div className="bg-gray-1">
      <PressReleaseContainer />
    </div>
  );
};

export default PressRelease;


export async function generateMetadata() {
  const apiBody = {
    page_name: "AllPressRelease",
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