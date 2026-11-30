import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import Btn from "../../common/Btn";
import { ArrowUpRight, FileDown } from "lucide-react";

type Props = {
  ref?: React.Ref<HTMLDivElement>;
};

function RelatedReports({ ref }: Props) {
  const { pcrReportList, mcrreportList, staticWords } = usePriceTrendProduct();

  const IsReportsDataEmpty =
    (pcrReportList && pcrReportList.length > 0) ||
    (mcrreportList && mcrreportList.length > 0);

  const AllReports = IsReportsDataEmpty
    ? [
        ...(pcrReportList?.map((item) => ({
          ReportId: item.PCReportID,
          Title: item.Name,
          ShortTitle: item.ShortName,
          ShortDescription: item.ShortDescription,
          Url: `/cost-analysis/${item.Url}`,
          Quater: item.Quater,
          Image: null, // Placeholder if `pcr_report_list` does not have images
          ImageAltTag: null, // Placeholder if `pcr_report_list` does not have images
          downloadSample: "requestsample",
        })) ?? []),
        ...(mcrreportList?.map((item) => ({
          ReportId: item.ReportId,
          Title: item.Title,
          ShortTitle: item.ShortTitle,
          ShortDescription: item.ShortDescription,
          Url: `/reports/${item.Url}`,
          Quater: null, // Placeholder if `mrr_report_list` does not have Quater
          Image: item.Image,
          ImageAltTag: item.ImageAltTag,
          downloadSample: "request-sample",
        })) ?? []),
      ]
    : [];

  const otherRelatedReportsText =
    staticWords?.other_related_reports || "Other Related Reports";

    const requestSampleText = staticWords?.request_free_sample || "Request Free Sample";
    const viewMoreText = staticWords?.view_more || "View More";

  return (
    <>
      <div ref={ref}>
        <div className="main-order-report-sec stn-pad-x  py-10 bg-white">
          <h2 className="text-purple-1 font-light stn-h2  mb-8">
            {otherRelatedReportsText || "Other Related Reports"}
          </h2>

          {IsReportsDataEmpty ? (
            <div className="space-y-6">
              {/* <div className="mt-10 border-2"></div> */}
              {AllReports.map((report, index) => {
                return (
                  <div
                    key={index}
                    className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-3xl">
                      <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4 text-left">
                        {report.ShortTitle}
                      </h3>
                    </div>
                    <div className="px-6 pb-6">
                      {/* SEO request 2026-11-17: description clamped to ONE line, overflow shown as "…". Old: className="text-black-1 my-4 text-base leading-relaxed" (no clamp) */}
                      <p
                        className="text-black-1 my-4 text-base leading-relaxed line-clamp-1"
                        title={report.ShortDescription || undefined}
                      >
                        {report.ShortDescription}
                      </p>

                      <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
                        <Btn
                          href={`${report.Url}/${report.downloadSample}`}
                          pressScale={0.97}
                          className="flex gap-2 items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition"
                        >
                          <FileDown className="h-5 w-5" />
                          {requestSampleText || "Request Free Sample"}
                        </Btn>
                        <Btn
                          href={report.Url}
                          pressScale={0.97}
                          className="flex gap-2 items-center justify-center bg-purple-1 hover:bg-purple-2 text-white text-center text-base font-medium rounded-lg px-8 py-2 transition"
                        >
                          {viewMoreText || "View More"}
                          <ArrowUpRight />
                        </Btn>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition py-8 text-center flex justify-center items-center">
              <NoSearchResults placeholder="Currently, There are no reports to show." />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default RelatedReports;

// {/* Card 1 */}
// <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition">
//   <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-xl">
//     <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4">
//       Indium Acetate Production Cost Report 2025
//     </h3>
//   </div>
//   <div className="px-6 pb-6">
//     <p className="text-black-1 my-4 text-base leading-relaxed">
//       Acetoin prices are expected to be influenced by the trends in
//       feedstock costs and the performance of industries that utilize
//       this chemical. As market dynamics shift, these factors will
//       play a crucial role in determining pricing strategies.
//     </p>

//     <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
//       <button className="flex  items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition">
//         <Download className="h-5 w-5 mr-2" />
//         Download Free Sample
//       </button>
//       <button className="bg-purple-1 hover:bg-purple-2 text-white text-base font-medium rounded-lg px-8 py-2 transition">
//         View More
//       </button>
//     </div>
//   </div>
// </div>

// {/* Card 2 */}
// <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition">
//   <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-3xl">
//     <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4">
//       Indium Acetate Manufacturing Plant Project Report 2025
//     </h3>
//   </div>
//   <div className="px-6 pb-6">
//     <p className="text-black-1 my-4 text-base leading-relaxed">
//       The pricing of Acetoin is anticipated to align with the
//       fluctuations in feedstock costs and the overall performance of
//       related industries. Monitoring these elements will be
//       essential for understanding future price movements.
//     </p>

//     <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
//       <button className="flex  items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition">
//         <Download className="h-5 w-5 mr-2" />
//         Download Free Sample
//       </button>
//       <button className="bg-purple-1 hover:bg-purple-2 text-white text-base font-medium rounded-lg px-8 py-2 transition">
//         View More
//       </button>
//     </div>
//   </div>
// </div>
