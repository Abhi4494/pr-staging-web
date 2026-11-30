"use client";

import React from "react";

type Props = {
  className?: string;
  report?: Record<string, unknown>;
};


function ReportSummary({ className, report }: Props) {
  
  if (!report) return null;
  
  return (
    true && (
      <>
        <div className={`${className}`}>
          <div
            className="pcr-reports-summary"
            dangerouslySetInnerHTML={{
              __html: report.description as TrustedHTML,
            }}
            ></div>
        </div>
      </>
    )
  );
}

export default ReportSummary;

{
  /* <header className="mb-4">
  <p className=" text-black-2 leading-8">
  This report provides the economy of producing ammonia by partial
  oxidation method. It uses heavy feedstocks such as coal and heavy
  fuel oil. The partial oxidation process comprises of an Air
  Separation Unit (ASU), Gasification chamber, soot removal and
  sulphur removal. The ASU produces oxygen and pure nitrogen. Then
  Gasification produces hydrogen from oxygen and hydrocarbon. This
  process introduces impurity such as soot and sulphur which are
  then removed.
  </p>
  <p className="mt-4 font-medium text-black-1">
  The project economic analysis provided in the report discusses a
  Germany-based plant:
  </p>
  </header>
  
  <div className="space-y-6">
  {reportSummary.map(({ title, children }) => {
    return (
      <div key={title}>
      <h3 className="text-lg font-medium text-purple-1">{title}</h3>
      {children && (
        <ul className="list-disc list-inside flex flex-col gap-2 mt-1 ml-4 text-black-1">
        {children.map(({ title }) => (
          <li key={title}>{title}</li>
          ))}
          </ul>
          )}
          </div>
          );
          })}
          </div> */
        }
        // const reportSummary = [
          //   {
            //     title: "Manufacturing Process",
            //     children: [
              //       { title: "Process Flow" },
              //       { title: "Material Flow" },
              //       { title: "Material Balance" },
              //     ],
              //   },
              //   {
                //     title: "Land and Site Cost",
                //     children: [
                  //       { title: "Offsite/Civil Works" },
                  //       { title: "Equipment Cost" },
                  //       { title: "Auxiliary Equipment Cost" },
                  //       { title: "Contingency" },
                  //       { title: "Engineering and Consulting Charges" },
                  //       { title: "Working Capital" },
                  //     ],
                  //   },
                  //   {
                    //     title: "Raw Material and Product's",
                    //     children: [
                      //       { title: "Raw Material Consumption" },
                      //       { title: "Product and Co-Product Generation" },
                      //       { title: "Capital Investment" },
                      //     ],
                      //   },
                      //   {
                        //     title: "Variable Cost",
                        //     children: [{ title: "Raw Material" }, { title: "Utilities" }],
                        //   },
                        //   {
          //     title: "Financing Costs",
          //     children: [
          //       { title: "Interest on Working Capital" },
          //       { title: "Interest on Loans" },
          //       { title: "General Sales and Admin Costs" },
          //       { title: "Production Cost Summary" },
          //       { title: "Depreciation Charges" },
          //     ],
          //   },
          //   {
            //     title: "Fixed Cost",
            //     children: [
              //       { title: "Labour Requirement & Wages" },
              //       { title: "Overhead Expenses" },
              //       { title: "Maintenance Charges" },
              //     ],
              //   },
              // ];
              
              
              // import { ActiveTabContext } from "./ReportOverview";
              // tab: number;
              // const { activeTab } = useContext(ActiveTabContext);