"use client";
// import MCRReportsContainer from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";

import { ReportSummary } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import React from "react";

function MCRReportPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  if (false) console.log(slug);

  // const description = React.useContext(ReportSummary);

  // Consume the context
  const context = React.useContext(ReportSummary);

  // Check if context or reportSummary exists (can be null if not provided)
  // if (!context || !context.reportSummary) {
  //   return <div className="p-10 text-center">No report summary available.</div>;
  // }

  // const { reportSummary, setActiveTab } = context;

  React.useEffect(() => {
    if (!context || !context.setActiveTab) return;
    context?.setActiveTab("");
  }, []);

  return (
    <>
      <div className="mcr-report-summary">
        <div
          dangerouslySetInnerHTML={{
            __html: context?.reportSummary ?? "",
            // ((description as Record<string, unknown>)
            //   ?.reportSummary as TrustedHTML) ?? "",
          }}
        ></div>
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
