import MCRReportsContainer from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import { fetchPostPricingDetails } from "@/lib/common/api";
import { fetchMCRReportSummary } from "@/lib/mcr/api";
import Image from "next/image";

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

  const response = await fetchMCRReportSummary(body);
  if (response.statusCode !== 200) return;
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
    similar_report: similarReports,
    BreadCrumb: breadCrumb,
  } = data;

  const pricingResponse = await fetchPostPricingDetails({ price_type: "MRR" });
  const pricingData = pricingResponse;


  const pageData = {
    id,
    bannerData: {
      h1text: shortTtitle,
      paraText: shortDescription,
      breadcrumbsList: [
        { name: "home", href: "/", isCurrent: false },
        { name: "Reports", href: "/mcr-reports", isCurrent: false },
        { name: breadCrumb, isCurrent: true },
      ],
      sectionClassName: "pr-gradient-1 text-white mb-0",
      containerClassName: ``,
      rowClassName: "flex flex-col md:flex-row",
      leftColClassName: "lg:w-2/3",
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
        href: `/reports/${slug}/`,
        tab:"",
        isActive: false,
    },
    {
        index: 2,
        label: "Table of Contents",
        href: `/reports/${slug}/toc`,
        tab:"toc",
        isActive: false,
    },
    {
        index: 3,
        label: "Pricing Details",
        href: `/reports/${slug}/pricing-details`,
        tab:"pricing-details",
        isActive: false,
    },
    {
        index: 4,
        label: "Request Sample",
        href: `/reports/${slug}/request-sample`,
        tab:"request-sample",
        isActive: false,
      },
    ],
    similarReports,
    url,
    title,
    imageUrl,
    imageAltText,
    reportSummary: description,
    pricingData
  };

  return (
    <>
      <MCRReportsContainer {...pageData}>{children}</MCRReportsContainer>
    </>
  );
}
