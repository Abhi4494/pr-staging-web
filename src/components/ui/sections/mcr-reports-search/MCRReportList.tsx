import React from "react";
// import { useSearch } from "../../common/new_context_providers/SearchContext";
import MCRReport from "./MCRReportListItem";
import Link from "next/link";

export type MCRReportListType = {
  id: number;
  name: string;
  shortName: string;
  description: string;
  url: string;
  date: string;
  tags: string[];
};

type Props = {
  reportsList: MCRReportListType[];
};

function MCRReportList({ reportsList }: Props) {
  // const { searchTerm } = useSearch();
  // console.log(reportsList, "ff");

  return (
    <>
      <section className="mb-0">
        <div className="bg-white stn-pad-x">
          {(reportsList ?? []).map((report, index, arr) => {
            const lastItem = arr.length - 1;
            return (
              <Link
                href={`/reports/${report.url}`}
                key={index}
                className={`${
                  lastItem !== index ? "border-b border-gray-4" : ""
                } block p-[32px_12px]`}
              >
                <MCRReport report={report} />
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default MCRReportList;
