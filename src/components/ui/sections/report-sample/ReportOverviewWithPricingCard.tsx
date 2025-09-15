"use client";

import React from "react";
import PricingCard from "../../common/PricingCard";
import ReportOverview from "./ReportOverview";
import ReportSample from "./ReportSample";
import ReportSummary from "./ReportSummary";

type ReportApiData = Record<string, unknown>;

type Props = {
  report: ReportApiData;
  pricingDetails: Record<string, string | number>[];

};

const navTabsList = [
  {
    id: 1,
    label: "report summary",
    classNames: "rounded-ss-xl",
  },
  {
    id: 2,
    label: "report sample",
    classNames: "",
  },
];

function ReportOverviewWithPricingCard({ report, pricingDetails }: Props) {
  const [displayPayementMethods, setDisplayMethods] =
    React.useState<unknown>(true);

  return (
    <>
      <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
        <ReportOverview tabs={navTabsList} onTabChange={setDisplayMethods}>
          <ReportSummary
            tab={1}
            className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
            report={report}
          />
          <ReportSample
            tab={2}
            className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
          />
        </ReportOverview>
      </div>
      <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0">
        <PricingCard pricingDetails={pricingDetails} displayPayementMethods={Boolean(displayPayementMethods)} />
      </div>
    </>
  );
}

export default ReportOverviewWithPricingCard;
