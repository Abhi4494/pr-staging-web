import Icon from "@/components/svgs";
import type { Report } from "@/types";
import { Phone } from "lucide-react";
import Image from "next/image";
import ReportFAQ from "../../common/ReportFAQ";
import Btn from "../../common/Btn";
// Author Module (2026-06-04 — PCR PRODUCT pass). The author card sits just
// ABOVE the "Need more help" contact block (user spec). `showVerifiedBadge`
// turns on the gold star badge — scoped to this PCR-product route (other
// AuthorsSection surfaces leave it off). AuthorsSection self-hides on
// null/empty authors, so products without qualifying authors render nothing.
import AuthorsSection from "../../common/AuthorsSection";
import type { Author } from "@/lib/author/api";
// Localized PCR-product chrome (2026-06-10; second static-words batch
// 2026-06-11). The AuthorsSection labels ("Written By" / "Read Full Bio" /
// "Trusted by clients") plus the report-list copy ("Reports" heading, "Basic
// Report From", "Request Free Sample", "View More") and the "Need more help?"
// contact block (heading, 5 bullets, "Still Need Help?") now all have matching
// `static_words` keys. Threaded from the localized page.tsx ONLY — EN callers
// pass nothing → English literals (byte-identical).
import type { PCRStaticWords } from "@/lib/pcr/lang";

// interface ReportProps {
//     report: Report;
// };

type props = {
  productName: string;
  faqs?: string | TrustedHTML;
  reportList?: Record<string, unknown>[];
  // Author Module (2026-06-04). Filtered authors (post-`hasPublicProfile`)
  // threaded from page.tsx. Nullable so callers/failure paths compile; the
  // card self-hides when null/empty.
  authors?: Author[] | null;
  // Localized chrome (2026-06-10). undefined on EN → AuthorsSection labels
  // fall back to English literals.
  staticWords?: PCRStaticWords;
};

// const report: Report[] = [
//   {
//     id: "1",
//     title: "Isopropyl Alcohol Production from Acetone",
//     description:
//       "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
//     imageUrl: "/report-sec-img.webp", // use a real path or public folder
//     details: "Details : Germany - based plant Q1 2025",
//     price: {
//       old: "$ 2499.00 USD",
//       current: "$ 2499.00 USD",
//     },
//     tag: "Basic Report From",
//   },
//   {
//     id: "2",
//     title: "Isopropyl Alcohol Production from Acetone",
//     description:
//       "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
//     imageUrl: "/report-sec-img.webp",
//     details: "Details : Germany - based plant Q1 2025",
//     price: {
//       old: "$ 2499.00 USD",
//       current: "$ 2499.00 USD",
//     },
//     tag: "Basic Report From",
//   },
//   {
//     id: "3",
//     title: "Isopropyl Alcohol Production from Acetone",
//     description:
//       "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
//     imageUrl: "/report-sec-img.webp",
//     details: "Details : Germany - based plant Q1 2025",
//     price: {
//       old: "$ 2499.00 USD",
//       current: "$ 2499.00 USD",
//     },
//     tag: "Basic Report From",
//   },
// ];

function Report({ productName, faqs, reportList, authors, staticWords }: props) {
  const modifiedReportList =
    reportList?.map((report) => ({
      id: report.PCReportID,
      title: report.ShortName,
      quater: report.Quater,
      description: report.ShortDescription,
      country: report.country_data,
      imageUrl: "/report-sec-img.webp",
      url: report.Url,
      details: report.details,
      price: {
        strikeprice:Number(report.StrikePrice),
        discount: Number(report.discount_percent),
        current: Number(report.price),
      },
      // Localized tag (2026-06-11); undefined on EN → English literal.
      tag: staticWords?.basic_report_from || "Basic Report From",
    })) || [];

  // ----------------------------------------------------------------------
  // Empty-reports gate (2026-05-19).
  //
  // When a PCR product has no report listings, the backend returns
  // `reportList` as an empty array (or undefined → falls through to []
  // above). Without this gate the section still rendered:
  //   1. A bold "{productName} Reports" heading band, and
  //   2. The "{productName} Production Cost Processes with Cost Analysis"
  //      descriptor line directly below it,
  // followed by literally nothing — the `.map()` produces zero children.
  // That reads as a broken/empty stub.
  //
  // What we hide vs. keep (per user request — see screenshot in 2026-05-19
  // thread): hide ONLY the heading band + descriptor + list iteration.
  // KEEP the ReportFAQ block and the "Need more help?" / contact card
  // below — those are valuable regardless of whether the product ships
  // with report listings, and removing them would gut the section.
  //
  // The matching tab-filter in [slug]/page.tsx removes the "Reports" entry
  // from the floating section navbar in the same condition, so the user
  // never lands here via a tab click when this is false. The section
  // element with id="reports-section" still mounts (ReportFAQ + help
  // block live inside it) — only its leading heading + listing UI hide.
  // ----------------------------------------------------------------------
  const hasReports = modifiedReportList.length > 0;

  return (
    <>
      <section id="reports-section" className="report-section scroll-m-[140px]">
        <div className="report-container">
          <div className="space-y-6">
            {hasReports && (
              <>
                <div className="bg-gray-4 stn-pad-x py-4 leading-14">
                  <h2 className="stn-h2 font-normal! text-purple-2">
                    {/* Localized "Reports" (2026-06-11); undefined on EN →
                        English literal so the band reads "{name} Reports". */}
                    {productName} {staticWords?.reports || "Reports"}
                  </h2>
                </div>
                {/* Report List */}
                <div className="stn-pad-x text-black-2 space-y-4">
                  <p className="text-black-1">
                    {/* Localized descriptor (2026-06-12); undefined on EN →
                        English literal so the line reads "{name} Production Cost
                        Processes with Cost Analysis". */}
                    {productName}{" "}
                    {staticWords?.production_cost_processes_with_cost_analysis ||
                      "Production Cost Processes with Cost Analysis"}
                  </p>
                  {modifiedReportList.map((report, id) => {
                return (
                  <div
                    key={id}
                    className="flex py-4 xl:pt-8 xl:pb-0 report-gradient"
                  >
                    <div className="h-full xl:min-w-[190px] mob-md:max-w-[90px]">
                      {report.imageUrl && (
                        <Image
                          src={report.imageUrl}
                          width={500}
                          height={500}
                          alt="Report Cover"
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <div className="flex-1 space-y-4">
                      <h3 className="font-medium text-black-1 text-lg">
                        {String(report.title)}
                      </h3>
                      {/* SEO request 2026-11-17: description clamped to ONE line, overflow shown as "…". Old: line-clamp-3 */}
                      <p
                        className="text-black-2 mt-1 line-clamp-1 xl:pr-4"
                        title={String(report.description)}
                      >
                        {String(report.description)}
                      </p>
                      <div className="flex flex-col lg:flex-row justify-between gap-4 mt-2 pr-4">
                        {/* <p className="text-purple-2 mt-1">{report.details}</p> */}
                        <div className="flex flex-col mt-2">
                          <span className="text-purple-1 text-sm">
                            {report.tag}
                          </span>
                          <div className="">
                            {!!report.price.strikeprice && (
                              <span className="line-through text-trend-down mr-1">
                                ${Number(report.price.strikeprice).toFixed(2)}
                              </span>
                            )}
                            <span className="text-black-1">
                              ${report.price.current
                                ? report.price.current.toFixed(2)
                                : "price not available"}
                            </span>
                          </div>
                        </div>
                        <div className="flex md:items-center flex-col md:flex-row gap-2">
                          <Btn
                            href={`/cost-analysis/${report.url}/requestsample`}
                            pressScale={0.97}
                            className="flex justify-center mob-sm:text-xs gap-2 py-3 sm:px-5 bg-white hover:bg-purple-1 rounded-xl text-purple-1 hover:text-white hover:border-white border border-purple-1"
                          >
                            {" "}
                            <Icon name="downloadDocument" className="hidden" />{" "}
                            {/* Localized (2026-06-11); EN → English literal. */}
                            <span>
                              {staticWords?.request_free_sample ||
                                "Request Free Sample"}
                            </span>
                          </Btn>
                          <Btn
                            href={`/cost-analysis/${report.url}`}
                            pressScale={0.97}
                            className="text-center mob-sm:text-xs py-3 px-5 bg-purple-1 hover:bg-white rounded-xl text-white hover:text-purple-1 hover:border-purple-1 border border-transparent"
                          >
                            {/* Localized (2026-06-11); EN → English literal. */}
                            {staticWords?.view_more || "View More"}
                          </Btn>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
                </div>
              </>
            )}
            {/* FAQs */}
            <ReportFAQ productName={productName} faqs={faqs} />
            {/* <FAQS /> */}
            {/* Author Module (2026-06-04) — author card directly ABOVE the
                "Need more help" block (user spec). Verified star badge enabled
                here (showVerifiedBadge) per the PCR-product design. Renders
                nothing when `authors` is null/empty, so the contact block
                follows the report content seamlessly on products with no
                qualifying authors. */}
            {authors && authors.length > 0 && (
              <AuthorsSection
                className="stn-pad-x bg-white pb-6"
                authors={authors}
                showVerifiedBadge
                // Localized "Read Full Bio" / "Trusted by clients" labels
                // (2026-06-10); undefined on EN → English literals.
                staticWords={staticWords}
              />
            )}
            {/* Additional Help and Contact Info */}
            <div className="bg-gray-1">
              <div className="stn-pad-x space-y-6 py-6 xl:py-10">
                {/* <h3 className="stn-h3 text-purple-1">Need more help?</h3> */}
                {/* Localized "Need more help?" heading + the 5 bullets below
                    (2026-06-11). undefined on EN → English literals
                    (byte-identical). */}
                <p className="stn-h3 text-purple-1 font-heading">
                  {staticWords?.need_more_help || "Need more help?"}
                </p>
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="left-area lg:w-1/2 w-full order-2 lg:order-1">
                    <ul className="list-disc pl-6 py-4 text-black-2 flex flex-col justify-between gap-4 h-full">
                      <li>
                        {staticWords?.plant_level_economics ||
                          "Get plant-level economics customised to your capacity, technology route, location shortlist, financing assumptions, and expansion plans."}
                      </li>
                      <li>
                        {staticWords?.interactive_excel_models ||
                          "We offer interactive Excel cost models and dashboards so you can test scenarios on feedstock, utilities, prices, and margins in seconds."}
                      </li>
                      <li>
                        {staticWords?.analyst_insights ||
                          "Work directly with expert Procurement Resource analysts for insights on recent market trends, technology shifts, best practices, key risks, pricing, margins, ROI, and relevant standards and regulations."}
                      </li>
                      <li>
                        {staticWords?.strengthen_competitive_position ||
                          "Strengthen your competitive position by using these insights to optimise operations, sharpen sourcing strategies, and maximise profitability."}
                      </li>
                      <li>
                        {staticWords?.further_assistance ||
                          "For further assistance, share your requirements with our analysts using the options below, and we will quickly come back with tailored solutions and recommended next steps."}
                      </li>
                    </ul>
                  </div>
                  <div className="right-area lg:w-1/2 w-full lg:max-h-[450px] order-1 lg:order-2">
                    <Image
                      src={"/report_help_image.webp"}
                      width={600} // Replace with your actual path
                      height={600} // Replace with your actual path
                      alt="call center"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row justify-between lg:items-center rounded-lg bg-blue-4 text-white">
                  <div className="var-fsize flex items-center tab-lg:h-20 tab-lg:mb-2">
                    {/* semi-circle */}
                    <div className="mr-2 tab-lg:overflow-hidden tab-lg:rotate-45">
                      <Icon name="disc" className="" />
                      {/* <span className="h-15 w-15 rounded-full bg-blue-4"></span> */}
                    </div>
                    {/* Localized (2026-06-11); EN → English literal. */}
                    <p>{staticWords?.still_need_help || "Still Need Help?"}</p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-3 md:gap-6 md:items-center self-center tab-lg:pb-5 md:mr-8 mob-sm:text-sm">
                    <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg items-center">
                      <Phone size={18} />
                      +1 254 254 1750
                    </span>
                    <span className="text-center md:text-left">Or</span>
                    <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg">
                      <Icon name="mail" />
                      sales@procurementresource.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Report;

// function FAQS() {
//   return (
//     <div
//       className="leading-8"
//       dangerouslySetInnerHTML={{ __html: faqs ?? "" }}
//     />
//   );
// }

{
  /* Cost Report Details */
}
{
  /* <div className="py-6 bg-gray-1">
  <div className="stn-pad-x space-y-6">
    <h3 className="text-lg lg:text-2xl text-black-1 font-medium ">
      How does our {productName} Production Cost Report Provide
      Exhaustive Data and Extensive Insights?
    </h3>
    <p className="text-black-2 leading-8">
      At Procurement Resource, we not only focus on optimizing the
      should cost of production for 1,1-Difluoroethane but also
      provide our clients with extensive intel and rigorous
      information on every aspect of the production process. By
      utilizing a comprehensive cost model, we help you break down
      expenses related to raw materials, labor, and technology,
      offering clear pathways to savings. We also assist in
      evaluating the capital expenditure (CAPEX) and operating
      expenses (OPEX), which are often measured as cost per unit of
      production, such as USD/MT, ensuring that your financial
      planning is aligned with industry benchmarks.
    </p>
    <p className="text-black-2 leading-8">
      We offer valuable insights on the top technology providers,
      in-depth supplier database, and best manufacturers, helping
      you make informed decisions to improve efficiency.
      Additionally, we design the most feasible layout for your
      production needs, ensuring the entire process runs smoothly.
      By minimizing the cash cost of production, we ensure that you
      stay competitive while securing long-term profitability in the
      growing 1,1-Difluoroethane market. Partnering with Procurement
      Resource guarantees that every aspect of your production is
      cost-efficient, advanced, and tailored to your specific
      requirements.
    </p>
  </div>
</div> */
}
