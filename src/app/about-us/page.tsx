import React from "react";
import AboutUsContainer from "@/components/ui/sections/about-us/AboutUsContainer";
import { fetchCounterValues } from "@/lib/common/api";
import { API_COUNTER_TYPE } from "@/types";
import { fetchSeoData } from "@/lib/seo-data/api";
import { seoImage, seoImageObj } from "@/utils/helpers";

export async function generateMetadata() {
  const apiBody = {
    page_name: "AboutUs",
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

const AboutUs = async () => {
  const counterValues = {};
  const response = await fetchCounterValues();
  if (
    typeof response !== "string" &&
    response.statusCode === 200 &&
    response.data &&
    Object.values(response.data).length > 0
  ) {
    Object.assign(counterValues, response.data);
  }

  return (
    <div>
      <AboutUsContainer counterValues={counterValues as API_COUNTER_TYPE} />
    </div>
  );
};

export default AboutUs;

// import AboutUsSec from '@/components/ui/sections/about-us/AboutUsSec';
// import Banner from '@/components/ui/sections/about-us/Banner';
// import StickyLinks from '@/components/ui/sections/about-us/StickyLinks';
// import OurCommitment from '@/components/ui/sections/about-us/OurCommitment';
// import ServiceWeOffer from '@/components/ui/sections/about-us/ServiceWeOffer';
// import OurClients from '@/components/ui/sections/homepage/OurClients';
// import WorkWithUs from '@/components/ui/sections/homepage/WorkWithUs';
// import NeedSolutions from '@/components/ui/sections/about-us/NeedSolutions';
// import WhyChoose from '@/components/ui/sections/about-us/WhyChoose';
