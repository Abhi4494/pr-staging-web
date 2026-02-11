import Toastify from "@/components/ui/common/toaster/v1/Toast";
import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
import ContactSection from "@/components/ui/sections/homepage/Contact";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurClients from "@/components/ui/sections/homepage/OurClients";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
import TestimonialCarousel from "@/components/ui/sections/homepage/TestimonialCarousel";
import UpdateCenter from "@/components/ui/sections/homepage/UpdateCenter";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";
import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
import { fetchSeoData } from "@/lib/seo-data/api";
import { API_COMMODITY_HOME_PAGE } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";

// Revalidate the homepage every 5 minutes (300 seconds) for better performance
export const revalidate = 300;

export async function generateMetadata() {
  const apiBody = {
    page_name: "Home Page",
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

export default async function Home() {
  // Fetch commodity data on the server side
  // Report data (MCR, PCR, Price Trends) is now fetched on client side in CommodityDashboard
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };

  try {
    const response = await fetchCommodityDashboardApi();
    if (response && response.statusCode === 200 && response.data) {
      commodityData = response.data;
    }
  } catch (error) {
    console.error("Error fetching commodity dashboard data:", error);
  }

  return (
    <>
      <HomePageBanner />
      <CommodityDashboard commodityData={commodityData} />
      <OurSolutions />
      <UpdateCenter />
      <CommodityNewsletter />
      <OurClients />
      <TestimonialCarousel />
      {/* <div>other sections</div> */}
      <ContactSection />
      <WorkWithUs />
      <Toastify />
    </>
  );
}
