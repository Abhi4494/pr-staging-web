import React from "react";
import { ChevronRight } from "lucide-react";
import Icon from "@/components/svgs";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import { API_Job_Listing } from "@/interfaces";
import Btn from "../../common/Btn";

type Props = {
  jobs: API_Job_Listing[];
};

const JobCardsFromAPI = (props: Props) => {
  const { jobs } = props;
  const areJobsAvailable = jobs.length > 0;
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-4 md:gap-6">
      {areJobsAvailable ? (
        jobs.map((job, index) => {
          const {
            CareerID,
            // job_role,
            job_department,
            location,
            work_mode,
            Name,
            Description,
          } = job;

          return (
            <article
              key={index}
              className="rounded-xl bg-white border border-gray-4  hover:shadow-sm transition-shadow"
            >
              <div className="p-4 md:p-6">
                {job_department && (
                  <p className="text-lg main-lora md:text-xl font-medium text-black">
                    {job_department}
                  </p>
                )}

                <h3 className="mt-2 text-2xl font-medium text-black">{Name}</h3>

                <p className="mt-3 text-black-2 leading-relaxed text-justify ">
                  {Description}
                </p>

                <div className="mt-6 flex flex-col gap-4 min-h-[42px] sm:flex-row sm:items-center sm:justify-between">
                  {/* Left: location */}
                  <div className="flex items-start text-black-2">
                    <Icon
                      name="mapPin"
                      className="mr-2 h-5 w-5  text-purple-1"
                      aria-hidden="true"
                    />
                    <div className="flex items-center text-base md:text-lg">
                      <span>{location}</span>
                      {work_mode ? (
                        <>
                          <span className="mx-3 h-6 w-px bg-black/40 inline-block" />
                          <span>{work_mode}</span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  {/* Right: Apply */}
                  <Btn
                    // href={"#"}
                    href={{
                      pathname: "/career-form",
                      query: { careerId: CareerID },
                    }}
                    pressScale={0.97}
                    className="link-custom text-base inline-flex items-center gap-3"
                  >
                    <span>Apply Now</span>
                    <span className="link-custom-span">
                      <ChevronRight size={21} />
                    </span>
                  </Btn>
                </div>
              </div>
            </article>
          );
        })
      ) : (
        <>
          <article className="rounded-xl bg-white border border-gray-4  hover:shadow-sm transition-shadow">
            <NoSearchResults
              className="py-10 justify-center"
              placeholder="No Jobs Available For Given Criteria"
            />
          </article>
        </>
      )}
    </div>
  );
};

export default JobCardsFromAPI;

{
  /* <MapPin
    className="mr-2 h-5 w-5  text-purple-1"
    size={21}
    aria-hidden="true"
    /> */
}
//   {
//     id: "1",
//     // category: "Market Research and Analytics",
//     title: "Financial Analyst",
//     description:
//       "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
//     locations: ["Delhi NCR", "In Office"],
//     href: "/jobs/financial-analyst",
//   },
//   {
//     id: "2",
//     category: "Market Research and Analytics",
//     title: "Financial Analyst",
//     description:
//       "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
//     locations: ["Delhi NCR", "In Office"],
//     href: "/jobs/financial-analyst",
//   },
//   {
//     id: "3",
//     category: "Market Research and Analytics",
//     title: "Financial Analyst",
//     description:
//       "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
//     locations: ["Delhi NCR", "In Office"],
//     href: "/jobs/financial-analyst",
//   },
//   {
//     id: "4",
//     category: "Market Research and Analytics",
//     title: "Financial Analyst",
//     description:
//       "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
//     locations: ["Delhi NCR", "In Office"],
//     href: "/jobs/financial-analyst",
//   },
//   {
//     id: "5",
//     category: "Market Research and Analytics",
//     title: "Financial Analyst",
//     description:
//       "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
//     locations: ["Delhi NCR", "In Office"],
//     href: "/jobs/financial-analyst",
//   },

// type Job = {
//   id: string;
//   category?: string;
//   title: string;
//   description: string;
//   locations: string[]; // e.g. ["Delhi NCR", "Remote"]
//   href: string;
// };

// const jobs: Job[] = [
//   {
//     id: "1",
//     // category: "Market Research and Analytics",
//     title: "Pricing Analyst",
//     description:
//       "Build and maintain dynamic cost models for a wide range of commodities and feedstocks. You will conduct primary and secondary research to gather critical market intelligence, analyse pricing data, and generate actionable insights.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "2",
//     // category: "Market Research and Analytics",
//     title: "Senior Pricing Analyst",
//     description:
//       "Drive profitability by architecting advanced cost models for complex commodities and feedstocks. Spearhead market intelligence initiatives through primary and secondary research, uncover strategic insights through deep pricing analysis, and implement data-driven pricing strategies that deliver measurable business impact.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "3",
//     // category: "Market Research and Analytics",
//     title: "Content writer",
//     description:
//       "As a Content Writer, you'll craft diverse formats—from pricing articles and newsletters to blogs and in-depth reports. Your most critical asset? A versatile and adaptable writing style, paired with a genuine curiosity to master new subjects and formats. A strong scientific background is essential, providing the foundational knowledge necessary for success in this role.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "4",
//     // category: "Market Research and Analytics",
//     title: "Sr. Content Writer",
//     description:
//       "Suited for content creators with a demonstrated experience in market research, business insights, and market intelligence content, but we don’t limit you to this! Content writers with full-time work experience of more than 2 years and a science background in their graduation are welcome!",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "5",
//     // category: "Market Research and Analytics",
//     title: "Business Analyst",
//     description:
//       "Develop comprehensive production cost reports and dynamic price trend dashboards through detailed analysis of manufacturing data, feedstock markets, and pricing dynamics to enable data-driven operational decisions and strategic planning.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "6",
//     // category: "Market Research and Analytics",
//     title: "Senior Business Analyst",
//     description:
//       "Drive strategic insights by conducting rigorous primary and secondary research to collect critical market and operational data. This role focuses on synthesizing this intelligence through in-depth price trend analysis, cost model development, and detailed assessment of feedstock variables, manufacturing reports, and pricing dynamics. The position will further leverage comprehensive expenditure analysis to produce actionable, data-backed recommendations that directly enhance operational and financial outcomes for key stakeholders.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
// ];
