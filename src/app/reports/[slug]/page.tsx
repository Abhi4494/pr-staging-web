"use client";

import NoSearchResults from "@/components/ui/common/defaults/NoSearchResults";
import {
  HeadingSkeleton,
  ImageSkeleton,
  ParaSkeleton,
  SkeletonContainer,
  UlSkeleton,
} from "@/components/ui/common/loader/LoaderV8";
import { ReportDetails } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import { fetchMCRReportSummary } from "@/lib/mcr/api";
import React from "react";

function MCRReportPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  // if (false) console.log(slug,"fdc");
  const context = React.useContext(ReportDetails);

  // const [reportSummary, setReportSummary] = React.useState<TrustedHTML | null>(
  //   null
  // );
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const body = {
      url: slug,
    };
    async function loadReportSummary() {
      if(context?.reportSummary !== null) return;
      try {
        setLoading(true);
        context?.setSimilarReportsLoading?.(true);
        const response = await fetchMCRReportSummary(body);
        if (response && response.statusCode === 200) {
          const { data } = response;
          context?.setReportSummary(data.Description);
          context?.setReportSummaryfaqs(data.KeyQuestion);
          context?.setReportSummarytableData(data.TableData);
          context?.setSimilarReports?.(data.similar_report);
          // console.log(data.TableData, "vcres");
        } else {
          throw new Error("No Data Found");
        }
      } catch (err) {
        context?.setReportSummary(null);
        console.log(err);
      } finally {
        setLoading(false);
        context?.setSimilarReportsLoading?.(false);
      }
    }

    loadReportSummary();
  }, []);

  return (
    <>
      <div className="mcr-report-summary">
        {!loading ? (
          context?.reportSummary ? (
            <div
              dangerouslySetInnerHTML={{
                // __html: context?.reportSummary ?? "",
                __html: context.reportSummary || "",
                // ((description as Record<string, unknown>)
                //   ?.reportSummary as TrustedHTML) ?? "",
              }}
            ></div>
          ) : (
            <div className="flex justify-center py-6 bg-gray-3">
              <NoSearchResults placeholder="No Report Summary found for given criteria." />
            </div>
          )
        ) : (
          <>
            <SkeletonContainer paraClassName="flex flex-col" className="space-y-2" line={4}>
              <HeadingSkeleton />
              <ParaSkeleton line={4} />
              <ImageSkeleton />
              <ParaSkeleton line={4} />
              <UlSkeleton line={4} className="" />
              <ParaSkeleton line={4} />
            </SkeletonContainer>
          </>
        )}
      </div>
    </>
  );
}

export default MCRReportPage;

{
  /* {isMetaDataAvailable && <SeoHeadMetaData seoData={seoData} />}
  <div className="space-y-[50px] bg-gray-1 mb-[50px]">
  <Banner reportDetail={reportDetail} pricingDetails={pricingDetails} />
  <section className="grid grid-cols-12 gap-6 stn-pad-x">
  <ReportOverviewWithPricingCard report={reportDetail} pricingDetails={pricingDetails} />
  </section>
  <section className="mb-0">
  <ReportFAQ productName={productName} className="py-[50px]" />
  </section>
  <PricingDetails
  pricingDetails={pricingDetails}
  className={"bg-white mb-0 py-[50px] md:mx-[-20px] lg:mx-none "}
  />
  <ReportUseCases className="mb-0 xl:pb-[80px]" />
  <OrderReport />
  </div> */
}

// Check if context or reportSummary exists (can be null if not provided)
// if (!context || !context.reportSummary) {
//   return <div className="p-10 text-center">No report summary available.</div>;
// }

// const { reportSummary, setActiveTab } = context;

// React.useEffect(() => {
//   if (!context || !context.setActiveTab) return;
//   context?.setActiveTab("");
// }, []);

// const description = React.useContext(ReportSummary);

// Consume the context
