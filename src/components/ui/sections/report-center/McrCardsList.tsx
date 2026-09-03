import { ArrowRight } from "lucide-react";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";
import { API_MCR_Reports_List_TYPE, REF } from "@/types";
import React from "react";
import CustomLoader from "../../common/loader/LoaderV5";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import NoSearchResults from "../../common/defaults/NoSearchResults";

interface Props {
  reports: API_MCR_Reports_List_TYPE[];
  isLoading?: boolean;
  ref?: REF<HTMLDivElement | null>;
}

function Card({ report }: { report: API_MCR_Reports_List_TYPE }) {
  const style = {
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  };

  return (
    <Btn
      href={`/reports/${report.Url}`}
      pressScale={0.98}
      style={style}
      className="group bg-white rounded-lg p-4 border border-gray-4 hover:bg-gray-1  hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col"
    >
      <div className="relative w-full aspect-[2/1] flex items-center justify-center">
        {/* Badges */}
        <div className="absolute left-3 top-3 flex gap-2 z-10">
          <span className="bg-blue-2 text-white text-xs font-medium px-2 py-1 rounded-sm  select-none">
            Email Delivery
          </span>
        </div>
        {report.discount_percent && (
          <span className="absolute right-3 top-3 bg-trend-down text-white text-xs font-medium px-2 py-1 rounded-sm select-none z-10">
            {report.discount_percent} Off
          </span>
        )}
        {/* Image */}
        <ImageComp
          src={report.Image}
          alt="Business Report"
          customClassName="relative w-full h-full"
          customImageClassName="absolute object-cover overflow-hidden rounded-md"
          sizes="(max-width: 768px) 100vw, 33vw"
          // 2026-07-22 — Override the sitewide fallback for null/empty images.
          // The live/prod MCR data returns `Image: null` for the newest reports
          // (category-filtered lists on report-center/[slug] surface 40+ nulls),
          // so ImageComp's default `/no_image_available.jpg` was rendering a grey
          // "no image available" placeholder on those cards while every populated
          // row shows the generic book mockup. Point the fallback at the same book
          // mockup the /reports listing already uses (see mcr-reports/ReportsList
          // fallbackSrc), so null-image cards look identical to populated ones.
          // NOTE: permanent fix is backend — populate Image on image-less records.
          fallbackSrc="/procurement_book_mockup-v2.webp"
        />
      </div>
      {/* Card content */}
      <div className="flex flex-col flex-1  pt-4">
        <div className="flex items-center gap-1 w-60 bg-gray-1 p-2 mb-2">
          <span className="text-purple-1 font-medium text-[15px]">
            Starting From
          </span>
          <span className="text-purple-1 font-medium text-[15px]">
            Price: $ {Number(report.price).toFixed(2)}
          </span>
        </div>
        <div className="text-lg font-medium leading-relaxed text-black mb-2">
          <p> {report.ShortTitle}</p>
        </div>
        <div className="text-black-2 text-base leafing-relaxed mb-4 flex-1 line-clamp-3">
          <p> {report.ShortDescription}</p>
        </div>
        <span
          // href="#"
          className="text-purple-2 font-medium text-base flex items-center group-hover:underline gap-1 mt-auto"
        >
          Read More
          <ArrowRight className="ml-1 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Btn>
  );
}

function McrCardsList(props: Props) {
  const { reports, isLoading, ref } = props;

  return (
    <>
      <section className="mb-0 md:space-y-8 space-y-4">
        <div ref={ref} className="bg-gray-4 stn-pad-x py-4 leading-12">
          <h2 className="stn-h2 font-normal text-purple-2 pl-4 border-l border-dark-purple-1">
            Manufacturing Plant Project Reports
          </h2>
        </div>
        <div className="w-full stn-pad-x grid grid-cols-1 pb-8 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {!isLoading ? (
            isArrayValidAndNotEmpty(reports) ? (
              reports.map((report, index) => {
                return <Card key={index} report={report} />;
              })
            ) : (
              <div className="p-2 col-span-full flex items-center justify-center text-center">
                <NoSearchResults />
              </div>
            )
          ) : (
            <div className="p-6 col-span-full text-center flex justify-center">
              <CustomLoader />
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default McrCardsList;
