import React, { useContext } from "react";
import Image from "next/image";
import { ReportDetails } from "./MCRReportsContainerPage";

const KeyInsightsReports = () => {
  const context = useContext(ReportDetails);

  const staticWords = context?.staticWords;

  const key_insights_table_data =
    staticWords?.key_insights_and_report_highlights ||
    "Key Insights and Report Highlights";
  const report_title = staticWords?.report_title || "Report Title";

  return (
    <section className="bg-gray-1 border-t border-gray-5 relative mcr-key-insights-table">
      <div className="bg-gray-1 stn-pad-x py-6">
        <h2 className="text-center stn-h2 text-purple-3 mb-6">
          {key_insights_table_data || "Key Insights and Report Highlights"}
        </h2>
        <div className="key-in-image-area relative">
          <Image
            src="/key-bg.webp"
            alt="Descriptive alt text"
            width={500}
            height={300}
            className="rounded-xl absolute  object-cover w-full  h-full"
            priority
          />

          <div className="relative table-area-main top-2 p-2.5 md:p-8 w-full">
            <p>{report_title || "Report Title"}</p>
            {context?.reportName && (
              <p className="font-heading report-title-head">
                {" "}
                {context?.reportName}
              </p>
            )}
            <div
              className="table-area"
              dangerouslySetInnerHTML={{
                __html: context?.reportSummarytableData as TrustedHTML,
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyInsightsReports;

//   <table>
//     <tbody>
//       {keyInsights.map((item, idx) => (
//         <tr key={idx}>
//           <td>
//             <strong>{item.title}</strong>
//           </td>
//           <td>{item.desc}</td>
//         </tr>
//       ))}
//     </tbody>
//   </table>

// const keyInsights = [
//   {
//     title: "Preface",
//     desc: "Overview of the study and its significance.",
//   },
//   {
//     title: "Scope and Methodology",
//     desc: "Key Questions Answered, Methodology, Estimations & Assumptions.",
//   },
//   {
//     title: "Executive Summary",
//     desc: "Global Market Scenario, Production Cost Summary, Income Projections, Expenditure Projections, Profit Analysis.",
//   },
//   {
//     title: "Global Market Insights",
//     desc: "Market Overview, Historical and Forecast (2019-2029), Market Breakup by Segment, Market Breakup by Region, Price Trends (Raw Material Price Trends, Indium Acetate Price Trends), Competitive Landscape (Key Players, Profiles of Key Players).",
//   },
//   {
//     title: "Detailed Process Flow",
//     desc: "Product Overview, Properties and Applications, Manufacturing Process Flow, Process Details.",
//   },

//   {
//     title: "Project Details",
//     desc: "Total Capital Investment, Land and Site Cost, Offsites/Civil Works Cost, Plant Machinery Cost, Auxiliary Equipment Cost, Contingency, Consulting and Engineering Charges, Working Capital.",
//   },
//   {
//     title: "Variable Cost Analysis",
//     desc: "Raw Material Specifications, Raw Material Consumption, Raw Material Costs, Utilities Consumption and Costs, Co-product Cost Credit, Labour Requirements and Costs.",
//   },
//   {
//     title: "Global Market Insights",
//     desc: "Costs associated with sales and administration.",
//   },
//   {
//     title: "Fixed Cost Analysis",
//     desc: "Plant Repair & Maintenance Cost, Overheads Cost, Insurance Cost, Financing Costs, Depreciation Charges.",
//   },
//   {
//     title: "General Sales and Administration Costs",
//     desc: "Costs associated with sales and administration.",
//   },
//   {
//     title: "Project Economics",
//     desc: "Plant Repair & Maintenance Cost, Overheads Cost, Insurance Cost, Financing Costs, Depreciation Charges.",
//   },
//   {
//     title: "Project Economics",
//     desc: "Techno-economic Parameters, Income Projections, Expenditure Projections, Financial Analysis (Payback Period, Net Present Value, Internal Rate of Return), Profit Analysis, Production Cost Summary.",
//   },
//   {
//     title: "Report Format",
//     desc: "PDF for BASIC and PREMIUM; PDF+Dynamic Excel for ENTERPRISE.",
//   },
//   {
//     title: "Customization Scope",
//     desc: "The report can be customized based on the customer's requirements.",
//   },
//   {
//     title: "Post-Sale Analyst Support",
//     desc: "10-12 Weeks of support post-sale.",
//   },
//   {
//     title: "Delivery Format",
//     desc: "PDF and Excel via email; editable versions (PPT/Word) on special request.",
//   },
// ];
