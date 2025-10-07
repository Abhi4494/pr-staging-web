// "use client";

import { notFound } from "next/navigation";

// import PricingCard from "@/components/ui/common/PricingCard";
// import ReportFAQ from "@/components/ui/common/ReportFAQ";
// import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
// import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
// import Banner from "@/components/ui/sections/report-sample/banner";
// import ReportOverview from "@/components/ui/sections/report-sample/ReportOverview";
// import ReportSample from "@/components/ui/sections/report-sample/ReportSample";
// import ReportSummary from "@/components/ui/sections/report-sample/ReportSummary";
// import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";
// import { useState } from "react";

// function Page() {
//   const productName = "1,1-Difluoroethane";

//   const reportDetail = {
//     id: 1433,
//     Industry: 2,
//     countryId: 28,
//     quarter: "Q4 2023",
//     name: "Heptane Production Cost Breakup by the Three-step Chemical Reaction",
//     shortName: "Heptane Production by the Three-step Chemical Reaction",
//     shortDescription:
//       "This study analyzes by the Three-step Chemical Reaction covering manufacturing, process flow, operating expenses, and financial considerations.",
//     breadcrumb: "by the Three-step Chemical Reaction",
//     description:
//       "<p>This report proffers the thorough economics of heptane production by three step chemical reaction. The production begins with the catalytic reduction of 2-heptanone, which yields 2-heptanol. The process is then followed by the dehydration of 2-heptanol, which generates a mixture of n-heptenes as an intermediate. The mixture obtained is further hydrogenated and leads to the formation of n-heptane as the end product. This complex reaction is utilized to produce heptane and its isomers.</p>\r\n\r\n<p><strong>The project economic analysis provided in the report discusses a Germany-based plant:</strong></p>\r\n\r\n<ul>\r\n\t<li>Manufacturing Process\r\n\t<ul>\r\n\t\t<li>Process Flow</li>\r\n\t\t<li>Material Flow</li>\r\n\t\t<li>Material Balance</li>\r\n\t</ul>\r\n\t</li>\r\n\t<li>Raw Material and Product/s Specifications\r\n\t<ul>\r\n\t\t<li>Raw Material Consumption</li>\r\n\t\t<li>Product and Co-Product Generation</li>\r\n\t\t<li>Capital Investment</li>\r\n\t</ul>\r\n\t</li>\r\n\t<li>Land and Site Cost\r\n\t<ul>\r\n\t\t<li>Offsites/Civil Works</li>\r\n\t\t<li>Equipment Cost</li>\r\n\t\t<li>Auxiliary Equipment Cost</li>\r\n\t\t<li>Contingency</li>\r\n\t\t<li>Engineering and Consulting Charges</li>\r\n\t\t<li>Working Capital</li>\r\n\t</ul>\r\n\t</li>\r\n\t<li>Variable Cost\r\n\t<ul>\r\n\t\t<li>Raw Material</li>\r\n\t\t<li>Utilities</li>\r\n\t</ul>\r\n\t</li>\r\n\t<li>Fixed Cost\r\n\t<ul>\r\n\t\t<li>Labor Requirement &amp; Wages</li>\r\n\t\t<li>Overhead Expenses</li>\r\n\t\t<li>Maintenance Charges</li>\r\n\t</ul>\r\n\t</li>\r\n\t<li>Financing Costs\r\n\t<ul>\r\n\t\t<li>Interest on Working Capital</li>\r\n\t\t<li>Interest on Loans</li>\r\n\t</ul>\r\n\t</li>\r\n\t<li>Depreciation Charges</li>\r\n\t<li>General Sales and Admin Costs</li>\r\n\t<li>Production Cost Summary</li>\r\n</ul>\r\n",
//     url: "heptane-production-by-the-three-step-chemical-reaction",
//     country: {
//       CountryName: "Germany",
//     },
//     category: {
//       CategoryName: "Chemicals",
//       Url: "chemicals",
//     },
//   };

//   const navTabsList = [
//     {
//       id: 1,
//       label: "report summary",
//       classNames: "rounded-ss-xl",
//     },
//     {
//       id: 2,
//       label: "report sample",
//       classNames: "",
//     },
//   ];

//   const [displayPayementMethods, setDisplayMethods] = useState<unknown>(true);

//   return (
//     <>
//       <div className="space-y-[50px] bg-gray-1 mb-[50px]">
//         <Banner reportDetail={reportDetail}/>
//         <section className="grid grid-cols-12 gap-6 stn-pad-x">
//           <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
//             <ReportOverview tabs={navTabsList} onTabChange={setDisplayMethods}>
//               <ReportSummary
//                 tab={1}
//                 className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
//               />
//               <ReportSample
//                 tab={2}
//                 className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
//               />
//             </ReportOverview>
//           </div>
//           <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0 ">
//             <PricingCard
//               displayPayementMethods={Boolean(displayPayementMethods)}
//             />
//           </div>
//         </section>
//         <section className="mb-0">
//           <div>
//             <ReportFAQ productName={productName} className="py-[50px]" />
//           </div>
//         </section>
//         <PricingDetails
//           className={"bg-white mb-0 pb-[50px] md:mx-[-20px] lg:mx-none "}
//         />
//         <ReportUseCases className="mb-0 xl:pb-[80px]" />
//         <OrderReport />
//       </div>
//     </>
//   );
// }

// export default Page;

function Page() {
  return notFound();
}
export default Page;
