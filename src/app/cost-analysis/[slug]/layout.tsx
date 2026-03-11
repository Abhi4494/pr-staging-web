import { fetchPostProductReportSummary } from "@/lib/pcr/api";
import { SeoMetaDeta, UrlParams } from "@/types";
import ReportFAQ from "@/components/ui/common/ReportFAQ";
import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
import Banner from "@/components/ui/sections/report-sample/banner";
import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";
import { fetchPostPricingDetails } from "@/lib/common/api";
import React from "react";
import ReportOverview from "@/components/ui/sections/report-sample/ReportOverview";
import { notFound } from "next/navigation";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateCostAnalysisReportSchema } from "@/lib/seo-data/costAnalysisReportSchema";
import { generateCostAnalysisProductSchema } from "@/lib/seo-data/costAnalysisProductSchema";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const body = { url: slug };

  const response = (await fetchPostProductReportSummary(body)) as {
    seoData: SeoMetaDeta;
    reportDetail: Record<string, unknown>;
  };

  const { seoData } = response;

  if (!seoData) {
    notFound();
  }

  if (seoData === undefined) return;
  // const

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

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const body = { url: slug };

  const response = (await fetchPostProductReportSummary(body)) as {
    seoData: SeoMetaDeta;
    reportDetail: Record<string, unknown>;
  };

  const { seoData, reportDetail } = response;

  if (!seoData || !reportDetail) {
    notFound();
  }

  const pricingBody = {
    price_type: "PCR", //Pass "PCR" or "MRR"
    ClusterId: reportDetail.cid as string,
  };

  const pricingDetails = await fetchPostPricingDetails(pricingBody);

  if (false) console.log(seoData, "seoData");
  const navTabsList = [
    {
      id: 1,
      label: "report summary",
      classNames: "rounded-ss-xl",
      href: "",
    },
    {
      id: 2,
      label: "Request sample",
      classNames: "",
      href: "requestsample",
    },
  ];

  if (
    typeof response === "object" &&
    !("reportDetail" in response) &&
    !("seoData" in response)
  ) {
    notFound();
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/cost-analysis/${slug}`;
  const productName = (reportDetail.name as string) || slug;
  const country =
    (reportDetail.country as Record<string, string>)?.CountryName || "";

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Cost Analysis", url: "cost-analysis" },
    {
      name: seoData?.BreadCrumb || (reportDetail.breadcrumb as string) || slug,
      url: `${slug}`,
    },
  ]);

  const reportSchema = generateCostAnalysisReportSchema({
    name: seoData?.MetaTitle || productName,
    description:
      seoData?.MetaDescription ||
      (reportDetail.shortDescription as string) ||
      "",
    url: pageUrl,
    productName,
    location: country,
  });

  const productSchema = generateCostAnalysisProductSchema({
    name: seoData?.MetaTitle || productName,
    description:
      seoData?.MetaDescription ||
      (reportDetail.shortDescription as string) ||
      "",
    url: pageUrl,
    price:
      Array.isArray(pricingDetails) && pricingDetails[0]?.ClusterPrice
        ? String(pricingDetails[0].ClusterPrice)
        : "",
    category: (reportDetail.category as Record<string, string>)
      .CategoryName as string,
  });

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbSchema, reportSchema, productSchema],
        }}
      />
      <div className="space-y-[50px] bg-gray-1 mb-[50px]">
        <Banner reportDetail={reportDetail} pricingDetails={pricingDetails} />
        <ReportOverview
          tabs={navTabsList}
          report={reportDetail}
          pricingDetails={pricingDetails}
          slug={slug}
        >
          {children}
        </ReportOverview>
        <section className="mb-0">
          <ReportFAQ productName={productName} className="py-[50px]" />
        </section>
        <PricingDetails
          reportId={reportDetail.id as string}
          pricingDetails={pricingDetails}
          className={"bg-white mb-0 py-[50px] md:mx-[-20px] lg:mx-none "}
        />
        <ReportUseCases className="mb-0 xl:pb-[80px]" />
        <OrderReport />
      </div>
    </>
  );
}
