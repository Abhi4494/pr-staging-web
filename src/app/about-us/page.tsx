import React from "react";
import AboutUsContainer from "@/components/ui/sections/about-us/AboutUsContainer";
import { fetchCounterValues } from "@/lib/common/api";
import { API_COUNTER_TYPE } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "about-us",
  };

  const response = await pageSeoData(apiBody);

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
  const apiBody = {
    slug: "about-us",
  };
  const counterValues = {};
  let h1Text = "Reliable Research for Real Procurement Decisions";
  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name;
  }
  const response = await fetchCounterValues();
  if (
    typeof response !== "string" &&
    response.statusCode === 200 &&
    response.data &&
    Object.values(response.data).length > 0
  ) {
    Object.assign(counterValues, response.data);
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "About Us", url: "about-us" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div>
        <AboutUsContainer
          h1Text={h1Text}
          counterValues={counterValues as API_COUNTER_TYPE}
        />
      </div>
    </>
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
