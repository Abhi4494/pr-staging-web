import React from "react";
import { ReportDetails } from "./MCRReportsContainerPage";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";

function SimilarReportSList() {
  const context = React.useContext(ReportDetails);

  const reportList = context?.similarReports;
  // Static-words wiring (2026-05-26): EN tree falls through to "Similar
  // Reports" via `||`; localized tree gets the API-shipped translation
  // (e.g. ES: "Informes similares"). `||` (not `??`) so an empty-string
  // API value also falls back to the EN literal. Single string — no
  // per-item label.
  // OLD (preserved per memory rule "never delete old code"):
  //   const similarReportsLabel = context?.staticWords?.similar_reports ?? "Similar Reports";
  const similarReportsLabel = context?.staticWords?.similar_reports || "Similar Reports";

  return (
    <>
      <div className="bg-gray-4 p-2">
        <p className="text-purple-1 text-center mb-2">
          {/* OLD (preserved per memory rule "never delete old code"):
                Similar Reports
              Now driven by staticWords?.similar_reports. */}
          {similarReportsLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {reportList?.map((report, index) => {
            return (
              <Btn
                href={`${report.Url}`}
                key={index}
                pressScale={0.98}
                className="group flex flex-col lg:w-auto md:w-[49%] gap-4 p-3 bg-white border border-gray-2 rounded-lg"
              >
                <div className="flex gap-2 bg-gray-1 border border-gray-4 rounded p-2">
                  {/* Old <ImageComp> had no `fallbackSrc`, so when the
                      similar-reports API returned `Image: null/""` or the
                      URL 404'd at runtime the card showed a broken image
                      (ImageComp's sitewide default is /no_image_available.jpg,
                      not the MCR book mock-up). Updated 2026-05-12 to match
                      the MCR reports listing page convention (see
                      ReportsList.tsx — fallbackSrc="/procurement_book_mockup.webp").
                      Old code preserved below per repo convention.
                  <ImageComp
                    customClassName="w-1/4 md:w-1/3"
                    src={report.Image}
                    alt={report.ImageAltTag ? report.ImageAltTag : ""}
                  />
                  */}
                  <ImageComp
                    customClassName="w-1/4 md:w-1/3"
                    src={report.Image}
                    alt={report.ImageAltTag ? report.ImageAltTag : ""}
                    // Override ImageComp's sitewide default
                    // (/no_image_available.jpg) with the MCR-specific book
                    // mock-up — same fallback used on the MCR reports
                    // listing page so detail-page similar-reports cards
                    // stay visually consistent with the listing grid.
                    fallbackSrc="/procurement_book_mockup-v2.webp"
                  />
                  <p>
                    Price Starting From <br></br>
                    <span className="font-bold">${report.price}</span>
                  </p>
                </div>
                <p className="text-purple-1 line-clamp-2 group-hover:underline">
                  {report.ShortTitle}
                </p>
              </Btn>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default SimilarReportSList;
