import React from "react";
// import { useSearch } from "../../common/new_context_providers/SearchContext";
import PCRReport from "./PCRReportListItem";
// import Link from "next/link";

export type PCRReportListType = {
  id: number;
  name: string;
  description: string;
  url: string;
  date: string;
  tags: string[];
};
export type CostAnalysisReportListType = {
  id: number;
  name: string;
  description: string;
  url: string;
  quater: string;
  date?: string;
  tags: {name:string, url:string}[];
  country:{name:string};
  price: string;
  strikePrice:string;
  discount: string;
};

type Props = {
  reportsList: CostAnalysisReportListType[];
}

function PCRReportList({reportsList}:Props) {
  // const { searchTerm } = useSearch();
  // console.log(reportsList,"ff")

  return (
    <>
      <section className="mb-0 mt-5">
        <div className="bg-white stn-pad-x">
          {(reportsList??[]).map((report, index, arr) => {
            const lastItem = arr.length - 1;
            return (
              <div
                // href={`/cost-analysis/${report.url}`}
                key={index}
                className={`${
                  lastItem !== index ? "border-b border-gray-4" : ""
                } block p-[32px_12px]`}
              >
                <PCRReport report = {report} />
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default PCRReportList;
