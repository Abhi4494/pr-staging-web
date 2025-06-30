"use client";

import PricingCard from "@/components/ui/common/PricingCard";
import ReportFAQ from "@/components/ui/common/ReportFAQ";
import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
import Banner from "@/components/ui/sections/report-sample/banner";
import ReportOverview from "@/components/ui/sections/report-sample/ReportOverview";
import ReportSample from "@/components/ui/sections/report-sample/ReportSample";
import ReportSummary from "@/components/ui/sections/report-sample/ReportSummary";
import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";
import { useState } from "react";

function Page() {
  const productName = "1,1-Difluoroethane";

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

  const [displayPayementMethods, setDisplayMethods] = useState<unknown>(true);

  return (
    <>
      <div className="space-y-[50px] bg-gray-1 mb-[50px]">
        <Banner />
        <section className="grid grid-cols-12 gap-6 stn-pad-x">
          <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
            <ReportOverview tabs={navTabsList} onTabChange={setDisplayMethods}>
              <ReportSummary
                tab={1}
                className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
              />
              <ReportSample
                tab={2}
                className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
              />
            </ReportOverview>
          </div>
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0 ">
            <PricingCard
              displayPayementMethods={Boolean(displayPayementMethods)}
            />
          </div>
        </section>
        <section className="mb-0">
          <div>
            <ReportFAQ productName={productName} className="py-[50px]" />
          </div>
        </section>
        <PricingDetails
          className={"bg-white mb-0 pb-[50px] md:mx-[-20px] lg:mx-none "}
        />
        <ReportUseCases className="mb-0 xl:pb-[80px]" />
        <OrderReport />
      </div>
    </>
  );
}

export default Page;
