import React from "react";
// import { useSearch } from "../../common/new_context_providers/SearchContext";
import MCRReport from "./MCRReportListItem";
import Btn from "../../common/Btn";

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

  return (
    <>
      <section className="mb-0">
        <div className="bg-white stn-pad-x">
          {(reportsList ?? []).map((report, index, arr) => {
            const lastItem = arr.length - 1;
            return (
              <Btn
                href={`/reports/${report.url}`}
                key={index}
                pressScale={0.98}
                className={`${
                  lastItem !== index ? "border-b border-gray-4" : ""
                } block p-[32px_12px]`}
              >
                <MCRReport report={report} />
              </Btn>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default MCRReportList;
