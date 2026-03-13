import MCRReportsContainer from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import { fetchPostPricingDetails } from "@/lib/common/api";
import {
  fetchMCRReportCommonDetails,
  // fetchMCRReportSummary,
  // fetchMCRReportTOC,
} from "@/lib/mcr/api";
import { UrlParams } from "@/types";

// import { generatePageMetaData } from "@/utils/api.helpers";
import Image from "next/image";
import ScrollToTop from "@/components/ui/common/defaults/ScrollToTop";
import { notFound } from "next/navigation";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateReportSchema } from "@/lib/seo-data/reportSchema";
import { generateProductSchema } from "@/lib/seo-data/productSchema";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const body = {
    url: slug,
  };
  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchMCRReportCommonDetails(body);

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;

  if (!seoData) notFound();

  return {
    title: seoData.MetaTitle,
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

export default async function MCRReportDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const body = {
    url: slug,
  };

  const response = await fetchMCRReportCommonDetails(body);

  // const response = await fetchMCRReportSummary(body);
  // // if (response.statusCode !== 200) return ;
  if (!response) notFound();
  if (response.statusCode !== 200) notFound();
  const data = response.data;

  const {
    ReportId: id,
    Title: title,
    ShortTitle: shortTtitle,
    Url: url,
    ShortDescription: shortDescription,
    Image: imageUrl,
    ImageAltTag: imageAltText,
    Description: description,
    // similar_report: similarReports,
    BreadCrumb: breadCrumb,
    // KeyQuestion: reportSummaryfaqs,
    // TableData: reportSummarytableData,
    ClusterId: cId,
  } = data;

  const pricingResponse = await fetchPostPricingDetails({
    price_type: "MRR",
    ClusterId: cId || "",
  });
  const pricingData = Array.isArray(pricingResponse) ? pricingResponse : [];

  // const tocResponse = await fetchMCRReportTOC(body);

  const pageData = {
    id,
    reportName: breadCrumb || "",
    bannerData: {
      h1text: shortTtitle,
      paraText: shortDescription,
      breadcrumbsList: [
        { name: "home", href: "/", isCurrent: false },
        { name: "Reports", href: "/reports", isCurrent: false },
        { name: breadCrumb, isCurrent: true },
      ],
      sectionClassName: "pr-gradient-1 text-white mb-0",
      containerClassName: ``,
      rowClassName: "flex flex-col md:flex-row",
      leftColClassName: "lg:w-2/3 my-auto",
      rightColClassName: "hidden lg:flex lg:w-1/4",
      rightSection: (
        <div className="min-w-[250px]">
          <Image
            src={"/banner-right-img.webp"} // Replace with your actual path
            alt="Production Cost Report"
            width={500}
            height={500}
            // className="w-full xl:w-[85%] h-auto shadow-lg rounded-md"
            priority
          />
        </div>
      ),
      hasRight: true,
    },
    tabsData: [
      {
        index: 1,
        label: "Report Summary",
        href: `/reports/${slug}`,
        tab: "",
        isActive: true,
      },
      {
        index: 2,
        label: "Table of Contents",
        href: `/reports/${slug}/toc`,
        tab: "toc",
        isActive: true,
        // isActive: tocResponse.statusCode === 200,
      },
      {
        index: 3,
        label: "Pricing Details",
        href: `/reports/${slug}/pricing-details`,
        tab: "pricing-details",
        isActive: Array.isArray(pricingResponse),
      },
      {
        index: 4,
        label: "Request Sample",
        href: `/reports/${slug}/request-sample`,
        tab: "request-sample",
        isActive: true,
      },
    ],
    // similarReports,
    url,
    title,
    imageUrl,
    imageAltText,
    reportSummary: description,
    pricingData,
    // tocContent:
    //   tocResponse.statusCode === 200 ? tocResponse.data.TableOfContent : "",
    // reportSummaryfaqs,
    // reportSummarytableData,
  };

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/reports/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Reports", url: "reports" },
    { name: breadCrumb || slug, url: `${slug}` },
  ]);

  const reportSchema = generateReportSchema({
    name: data.MetaTitle || title,
    description: data.MetaDescription || shortDescription,
    url: pageUrl,
    image: `${baseUrl}/banner-right-img.webp`,
    datePublished: data.CreatedDate || "",
    dateModified: data.CreatedDate || "",
  });

  const firstPrice = pricingData.length > 0
    ? String(pricingData[0].ClusterPrice)
    : undefined;

  const productSchema = generateProductSchema({
    name: title,
    description: data.MetaDescription || shortDescription,
    url: pageUrl,
    image: `${baseUrl}/banner-right-img.webp`,
    category: Array.isArray(data.categories)
      ? data.categories.map((c: { CategoryName: string }) => c.CategoryName).filter(Boolean)
      : undefined,
    ...(firstPrice && firstPrice !== "Infinity" ? { price: firstPrice } : {}),
  });

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbSchema, reportSchema, productSchema],
        }}
      />
      <ScrollToTop slug={slug} />
      <MCRReportsContainer {...pageData} slug={slug}>
        {children}
      </MCRReportsContainer>
    </>
  );
}
