"use client";

import { ActiveTabContext } from "@/components/ui/sections/report-sample/ReportOverview";
import ReportSummary from "@/components/ui/sections/report-sample/ReportSummary";
import React from "react";

function Page({ params }: { params: Promise<{ slug: string }> }) {
  if (false) console.log(React.use(params), "params");
  
  const { report } = React.useContext(ActiveTabContext);
  
  return (
    <>
      <ReportSummary
        className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
        report={report}
        />
    </>
  );
}

export default Page;



// import ReportFAQ from "@/components/ui/common/ReportFAQ";
// // import SeoHeadMetaData from "@/components/ui/common/SeoHead";
// import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
// import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
// import Banner from "@/components/ui/sections/report-sample/banner";
// import ReportOverviewWithPricingCard from "@/components/ui/sections/report-sample/ReportOverviewWithPricingCard";
// import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";
// import { fetchPostPricingDetails } from "@/lib/common/api";
// import { fetchPostProductReportSummary } from "@/lib/pcr/api";
// import { SeoMetaDeta } from "@/types";


// const { slug } = await params;
// const productName = "1,1-Difluoroethane";

// const body = { url: slug };

// const response = (await fetchPostProductReportSummary(body)) as {
  //   seoData: SeoMetaDeta;
  //   reportDetail: Record<string, unknown>;
  // };
  
  // const pricingBody = {
    //   price_type: "PCR", //Pass "PCR" or "MRR"
    // };
    
    // const pricingDetails = await fetchPostPricingDetails(pricingBody);
    
    // const { seoData,reportDetail } = response;
    // if(true) console.log(seoData,"seoData");
    // console.log(reportDetail,"seoData");
    
    // Check if meta data is available
    // const isMetaDataAvailable = seoData && Object.values(seoData).length > 0;
    {/* {isMetaDataAvailable && <SeoHeadMetaData seoData={seoData} />} */}
    {/* <div className="space-y-[50px] bg-gray-1 mb-[50px]">
      <Banner reportDetail={reportDetail} pricingDetails={pricingDetails} />
      <section className="grid grid-cols-12 gap-6 stn-pad-x">
      <ReportOverviewWithPricingCard
      report={reportDetail}
      pricingDetails={pricingDetails}
      slug={slug}
      />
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
      </div> */}