"use client";

import { PressReleaseDetailReport } from "@/interfaces";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import PressReleaseDetailBanner from "./PressReleaseDetailBanner";
import ReportDescription from "./ReportDescription";
import NeedMoreHelpSection from "./NeedMoreHelpSection";
// import PricingCard from "../../common/PricingCard";
import MCRReportPricingDetails from "../mcr-reports-detail/MCRReportPricingDetails";
import PricingCard from "./PricingCard";
// import NeedMoreHelpSection from "../../common/defaults/NeedMoreHelp";

interface Props extends PressReleaseDetailReport {
  //   pressReleaseData: PressReleaseDetailReport;
  //   some?: string;
  pricingData?: Record<string, string | number>[];
}

export const [PressReleaseDetailProvider, usePressReleaseDetaiProps] =
  createPropsContext<Props>();

function PressReleaseDetailContainer(props: Props) {
  const isPricingPlansValid = props.pricingData && props.pricingData.length > 0;
  const isSideDataValid = isPricingPlansValid;
  return (
    <>
      <PressReleaseDetailProvider {...props}>
        <PressReleaseDetailBanner />
        <section className="my-[50px]">
          <div className="grid grid-cols-12 gap-6">
            <div
              className={`col-span-12 ${
                isSideDataValid ? "lg:col-span-8 xl:col-span-9" : ""
              } flex flex-col`}
            >
              <div className="bg-gray-4 stn-pad-x py-4 mb-4 leading-12 ">
                <h2 className="stn-h2 font-normal! text-purple-2 pl-4 border-l border-dark-purple-1">
                  About the report
                </h2>
              </div>
              <div className="press-release-report-description px-4 md:px-[36px] lg:pl-[36px] lg:pr-0">
                <ReportDescription />
              </div>
            </div>
            {isSideDataValid && (
              <div className="col-span-12 lg:col-span-4 xl:col-span-3 px-4 md:px-[36px] lg:pr-[36px] lg:pl-0">
                {isPricingPlansValid && (
                  <PricingCard pricingDetails={props.pricingData} />
                )}
              </div>
            )}
          </div>
        </section>
        <NeedMoreHelpSection />
        {isPricingPlansValid && (
          <div className="mb-[50px]">
            <MCRReportPricingDetails pricingDetails={props.pricingData} />
          </div>
        )}
      </PressReleaseDetailProvider>
    </>
  );
}

export default PressReleaseDetailContainer;
