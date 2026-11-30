import Banner from "@/components/ui/sections/newsletter-home/Banner";
import React from "react";
import PrCommodityNewsletter from "@/components/ui/sections/newsletter-home/PrCommodityNewsletter";
import EsgNewsletter from "@/components/ui/sections/newsletter-home/EsgNewsletter";
import JoinNewsletter from "@/components/ui/sections/newsletter-home/JoinNewsletter";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";

// export const adminBaseUrl = process.env.NEXT_PUBLIC_ADMIN_BASE_URL;
export const revalidate = 300;

export async function generateMetadata() {
  const apiBody = {
    slug: "newsletter",
  };

  const response = await pageSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;
  if (!seoData) return;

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

const NewsletterHome = () => {
  return (
    <>
      <Banner />
      <section className="stn-pad-x bg-gray-1  border border-gray-4 space-y-7 md:py-[50px] py-[25px]">
        <PrCommodityNewsletter />
        <EsgNewsletter />
        <JoinNewsletter />
      </section>
    </>
  );
};

export default NewsletterHome;
