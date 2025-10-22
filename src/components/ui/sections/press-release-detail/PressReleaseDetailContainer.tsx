"use client";

import { PressReleaseDetailReport } from "@/interfaces";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import PressReleaseDetailBanner from "./PressReleaseDetailBanner";
import ReportDescription from "./ReportDescription";
import NeedMoreHelpSection from "./NeedMoreHelpSection";
// import NeedMoreHelpSection from "../../common/defaults/NeedMoreHelp";

interface Props extends PressReleaseDetailReport {
  //   pressReleaseData: PressReleaseDetailReport;
  some?: string;
}

export const [PressReleaseDetailProvider, usePressReleaseDetaiProps] =
  createPropsContext<Props>();

function PressReleaseDetailContainer(props: Props) {
  return (
    <>
      <PressReleaseDetailProvider {...props}>
        <PressReleaseDetailBanner />
        <section className="my-[50px]">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 xl:col-span-9 flex flex-col">
              <div className="bg-gray-4 stn-pad-x py-4 leading-12">
                <h2 className="stn-h2 font-normal! text-purple-2 pl-4 border-l border-dark-purple-1">
                  About the report
                </h2>
              </div>
              <div className="press-release-report-description p-4 md:pl-[36px] md:pr-0">
                <ReportDescription />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 xl:col-span-3 lg:mx-4 tab-lg:px-[36px] tab-sm:px-4 mt-0"></div>
          </div>
        </section>
        <NeedMoreHelpSection/>
      </PressReleaseDetailProvider>
    </>
  );
}

export default PressReleaseDetailContainer;
