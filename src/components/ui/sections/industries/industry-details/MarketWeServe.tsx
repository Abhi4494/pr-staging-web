"use client";
import React from "react";
import { FileText, ChevronRight } from "lucide-react";
import { useIndustryDetailProps } from "./IndustryDetailContainer";
import { isArrayValidAndNotEmpty, preventDefault } from "@/utils/helpers";
import useAuth from "@/hooks/useAuth";
import Btn from "../../../common/Btn";

const MarketWeServe = () => {
  const {
    Url,
    marmanufacturing_plant_project_report: mcr,
    price_trend_product_list: price_trend,
    production_cost_report: pcr,
    category_report: category,
    forecasting_report: forecasting,
  } = useIndustryDetailProps();

  const isMCR = isArrayValidAndNotEmpty(mcr);
  const isPriceTrend = isArrayValidAndNotEmpty(price_trend);
  const isPCR = isArrayValidAndNotEmpty(pcr);
  const isCategory = isArrayValidAndNotEmpty(category);
  const isForecasting = isArrayValidAndNotEmpty(forecasting);

  const mcrReportsData = isMCR
    ? (mcr.length > 6 ? mcr.slice(0, 6) : mcr).map((data) => {
        return {
          id: data.ReportId,
          title: data.ShortTitle,
          description: data.ShortDescription,
          link: data.Url,
        };
      })
    : [];

  const priceTrendReportsData = isPriceTrend
    ? price_trend.map((data) => {
        return {
          id: data.ProductID,
          title: data.Name,
          link: data.Url,
        };
      })
    : [];

  const pcrReportsData = isPCR
    ? (pcr.length > 6 ? pcr.slice(0, 6) : pcr).map((data) => {
        return {
          id: data.PCReportID,
          title: data.ShortName,
          description: data.Name,
          link: data.Url,
        };
      })
    : [];

  const categoryReportsData = isCategory
    ? category.map((data) => {
        if (false) console.log(data);
        return {
          id: "",
          title: "",
          description: "",
          link: "",
        };
      })
    : [];

  const forecastingReportsData = isForecasting
    ? forecasting.map((data) => {
        if (false) console.log(data);
        return {
          id: "",
          title: "",
          description: "",
          link: "",
        };
      })
    : [];

  const isUserLoggedIn = useAuth();

  return (
    <section className="pb-6 md:pb-12 space-y-6 md:space-y-10">
      <div className="stn-pad-x">
        <h2 className="stn-h2 text-purple-1 mb-6 md:mb-4">
          Reports we Provide
        </h2>

        {isMCR && (
          <>
            <div className="flex sm:items-center justify-between gap-4 mb-4 md:mb-6">
              {/* Title */}
              <h3 className="text-lg md:text-2xl  font-medium text-black">
                Manufacturing Plant Project Reports
              </h3>

              {/* View All Button */}
              <Btn
                href={`/report-center/${Url}`}
                pressScale={0.97}
                className="inline-flex items-center justify-center"
              >
                <span className="px-5 py-2 text-sm md:text-base font-normal text-purple-1 bg-gray-1 border border-gray-4 rounded-lg hover:bg-purple-1 hover:text-white hover:border-purple-1 transition-all duration-200 whitespace-nowrap">
                  View All
                </span>
              </Btn>
            </div>

            <div className="cards-new grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {mcrReportsData.map((report) => (
                <Btn
                  key={report.id}
                  href={`/reports/${report.link}`}
                  pressScale={0.98}
                  className="group block"
                >
                  <div className="relative flex items-start gap-4 p-5 md:p-6 bg-white border border-gray-4 rounded-xl hover:border-purple-1/20 hover:shadow-md transition-all duration-200 cursor-pointer h-full">
                    {/* Icon Container */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl ind-bg flex items-center justify-center">
                        <FileText
                          className="w-5 h-5 text-purple-1"
                          strokeWidth={2}
                        />
                      </div>
                    </div>

                    {/* Content Container */}
                    <div className="flex-1 min-w-0">
                      {/* Title */}
                      <h4 className="text-base main-inter md:text-lg font-medium text-black-1 mb-2 group-hover:text-purple-1 transition-colors duration-200 line-clamp-2">
                        {report.title}
                      </h4>

                      {/* Description */}
                      <p className="text-sm md:text-base text-black-2 leading-relaxed line-clamp-2">
                        {report.description}
                      </p>
                    </div>

                    {/* Arrow Icon */}
                    <div className="flex-shrink-0 self-start mt-1">
                      <ChevronRight
                        className="w-5 h-5 md:w-6 md:h-6 text-purple-1 group-hover:text-purple-2 group-hover:translate-x-1 transition-all duration-200"
                        strokeWidth={2}
                      />
                    </div>
                  </div>
                </Btn>
              ))}
            </div>
          </>
        )}
      </div>

      {/* redirection report ===== */}

      {isPriceTrend && (
        <div className="stn-pad-x ind-gr py-4 md:py-6">
          <div className="">
            {/* Header Section */}
            <div className="flex sm:items-center justify-between gap-4 mb-4">
              {/* Title */}
              {/* <h4 className="text-lg md:text-2xl  font-medium text-black">
                Price Trends
              </h4> */}
              <h3 className="text-lg md:text-2xl  font-medium text-black">
                Price Trends
              </h3>

              {/* View All Button */}
              <Btn
                href={`/price-trend-center/${Url}`}
                pressScale={0.97}
                className="inline-flex items-center justify-center"
              >
                <span className="px-5 py-2 text-sm md:text-base font-normal text-purple-1 bg-white border border-gray-4 rounded-lg hover:bg-purple-1 hover:text-white hover:border-purple-1 transition-all duration-200 whitespace-nowrap">
                  View All
                </span>
              </Btn>
            </div>

            {/* Price Trends Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 min-[90rem]:grid-cols-4 gap-3 md:gap-4">
              {priceTrendReportsData.map((item) => {
                const productUrl = isUserLoggedIn
                  ? `price-trend-dashboard/${item.link}`
                  : `/resource-center/${item.link}-price-trends`;
                return (
                  <Btn key={item.id} href={productUrl} pressScale={0.98} className="group block">
                    <div className="px-4 py-3  bg-white ind-box-con border border-gray-4 group-hover:border-purple-1/50 group-hover:shadow-md transition-all duration-200 cursor-pointer text-center">
                      <span className="text-sm md:text-base font-normal text-black-1 group-hover:text-purple-1 transition-colors duration-200">
                        {item.title}
                      </span>
                    </div>
                  </Btn>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {isPCR && (
        <div className="stn-pad-x">
          <div className="flex sm:items-center justify-between gap-4 mb-4 md:mb-6">
            {/* Title */}
            <h3 className="text-lg md:text-2xl  font-medium text-black">
              Production Cost Reports
            </h3>

            {/* View All Button */}
            <Btn
              href={`/pcr-center/${Url}`}
              pressScale={0.97}
              className="inline-flex items-center justify-center"
            >
              <span className="px-5 py-2 text-sm md:text-base font-normal text-purple-1 bg-gray-1 border border-gray-4 rounded-lg hover:bg-purple-1 hover:text-white hover:border-purple-1 transition-all duration-200 whitespace-nowrap">
                View All
              </span>
            </Btn>
          </div>

          <div className="cards-new grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {pcrReportsData.map((report) => (
              <Btn
                key={report.id}
                href={`/cost-analysis/${report.link}`}
                pressScale={0.98}
                className="group block"
              >
                <div className="relative flex items-start gap-4 p-5 md:p-6 bg-white border border-gray-4 rounded-xl hover:border-purple-1/20 hover:shadow-md transition-all duration-200 cursor-pointer h-full">
                  {/* Icon Container */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl ind-bg flex items-center justify-center">
                      <FileText
                        className="w-5 h-5 text-purple-1"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 min-w-0">
                    {/* Title */}
                    <h4 className="text-base main-inter md:text-lg font-medium text-black-1 mb-2 group-hover:text-purple-1 transition-colors duration-200 line-clamp-2">
                      {report.title}
                    </h4>

                    {/* Description */}
                    <p className="text-sm md:text-base text-black-2 leading-relaxed line-clamp-2">
                      {report.description}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="flex-shrink-0 self-start mt-1">
                    <ChevronRight
                      className="w-5 h-5 md:w-6 md:h-6 text-purple-1 group-hover:text-purple-2 group-hover:translate-x-1 transition-all duration-200"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </Btn>
            ))}
          </div>
        </div>
      )}

      {isCategory && (
        <div className="stn-pad-x">
          <div className="flex sm:items-center justify-between gap-4 mb-4 md:mb-6">
            {/* Title */}
            <h3 className="text-lg md:text-2xl  font-medium text-black">
              Category Reports
            </h3>

            {/* View All Button */}
            <Btn
              href={`#`}
              onClick={preventDefault}
              pressScale={0.97}
              className="inline-flex items-center justify-center"
            >
              <span className="px-5 py-2 text-sm md:text-base font-normal text-purple-1 bg-gray-1 border border-gray-4 rounded-lg hover:bg-purple-1 hover:text-white hover:border-purple-1 transition-all duration-200 whitespace-nowrap">
                View All
              </span>
            </Btn>
          </div>

          <div className="cards-new grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {categoryReportsData.map((report) => (
              <Btn key={report.id} href={report.link} pressScale={0.98} className="group block">
                <div className="relative flex items-start gap-4 p-5 md:p-6 bg-white border border-gray-4 rounded-xl hover:border-purple-1/20 hover:shadow-md transition-all duration-200 cursor-pointer h-full">
                  {/* Icon Container */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl ind-bg flex items-center justify-center">
                      <FileText
                        className="w-5 h-5 text-purple-1"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 min-w-0">
                    {/* Title */}
                    <h4 className="text-base main-inter md:text-lg font-medium text-black-1 mb-2 group-hover:text-purple-1 transition-colors duration-200 line-clamp-2">
                      {report.title}
                    </h4>

                    {/* Description */}
                    <p className="text-sm md:text-base text-black-2 leading-relaxed line-clamp-2">
                      {report.description}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="flex-shrink-0 self-start mt-1">
                    <ChevronRight
                      className="w-5 h-5 md:w-6 md:h-6 text-purple-1 group-hover:text-purple-2 group-hover:translate-x-1 transition-all duration-200"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </Btn>
            ))}
          </div>
        </div>
      )}

      {isForecasting && (
        <div className="stn-pad-x">
          <div className="flex sm:items-center justify-between gap-4 mb-4 md:mb-6">
            {/* Title */}
            <h3 className="text-lg md:text-2xl  font-medium text-black">
              Forecasting Reports
            </h3>

            {/* View All Button */}
            <Btn
              href={`#`}
              onClick={preventDefault}
              pressScale={0.97}
              className="inline-flex items-center justify-center"
            >
              <span className="px-5 py-2 text-sm md:text-base font-normal text-purple-1 bg-gray-1 border border-gray-4 rounded-lg hover:bg-purple-1 hover:text-white hover:border-purple-1 transition-all duration-200 whitespace-nowrap">
                View All
              </span>
            </Btn>
          </div>

          <div className="cards-new grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {forecastingReportsData.map((report) => (
              <Btn key={report.id} href={report.link} pressScale={0.98} className="group block">
                <div className="relative flex items-start gap-4 p-5 md:p-6 bg-white border border-gray-4 rounded-xl hover:border-purple-1/20 hover:shadow-md transition-all duration-200 cursor-pointer h-full">
                  {/* Icon Container */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl ind-bg flex items-center justify-center">
                      <FileText
                        className="w-5 h-5 text-purple-1"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 min-w-0">
                    {/* Title */}
                    <h4 className="text-base main-inter md:text-lg font-medium text-black-1 mb-2 group-hover:text-purple-1 transition-colors duration-200 line-clamp-2">
                      {report.title}
                    </h4>

                    {/* Description */}
                    <p className="text-sm md:text-base text-black-2 leading-relaxed line-clamp-2">
                      {report.description}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="flex-shrink-0 self-start mt-1">
                    <ChevronRight
                      className="w-5 h-5 md:w-6 md:h-6 text-purple-1 group-hover:text-purple-2 group-hover:translate-x-1 transition-all duration-200"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </Btn>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default MarketWeServe;

// const reportsData = [
//   {
//     id: 1,
//     title: "Indium Acetate Manufacturing Plant - Cost Analysis & ROI 2025",
//     description:
//       "Complete breakdown of manufacturing costs, ROI analysis, and market feasibility assessment.",
//     link: "/reports/indium-acetate-manufacturing",
//   },
//   {
//     id: 2,
//     title: "Ammonium Oxide Production Cost Breakup via Oxidation",
//     description:
//       "Complete breakdown of manufacturing costs, ROI analysis, and market feasibility assessment.",
//     link: "/reports/ammonium-oxide-production",
//   },
//   {
//     id: 3,
//     title: "Advanced Chemical Manufacturing Analysis 2025",
//     description:
//       "Complete breakdown of manufacturing costs, ROI analysis, and market feasibility assessment.",
//     link: "/reports/advanced-chemical-manufacturing",
//   },
//   {
//     id: 4,
//     title: "Industrial Production Cost Assessment Report",
//     description:
//       "Complete breakdown of manufacturing costs, ROI analysis, and market feasibility assessment.",
//     link: "/reports/industrial-production-cost",
//   },
//   {
//     id: 5,
//     title: "Chemical Process Optimization Study",
//     description:
//       "Complete breakdown of manufacturing costs, ROI analysis, and market feasibility assessment.",
//     link: "/reports/chemical-process-optimization",
//   },
//   {
//     id: 6,
//     title: "Specialty Chemicals Manufacturing Feasibility",
//     description:
//       "Complete breakdown of manufacturing costs, ROI analysis, and market feasibility assessment.",
//     link: "/reports/specialty-chemicals-manufacturing",
//   },
// ];

// const priceTrendsData = [
//   {
//     id: 1,
//     name: "Acetonitrile",
//     link: "/price-trends/acetonitrile",
//   },
//   {
//     id: 2,
//     name: "Benzene",
//     link: "/price-trends/benzene",
//   },
//   {
//     id: 3,
//     name: "Chloroform",
//     link: "/price-trends/chloroform",
//   },
//   {
//     id: 4,
//     name: "Dichloromethane",
//     link: "/price-trends/dichloromethane",
//   },
//   {
//     id: 5,
//     name: "Ethanol",
//     link: "/price-trends/ethanol",
//   },
//   {
//     id: 6,
//     name: "Acetonitrile",
//     link: "/price-trends/acetonitrile-2",
//   },
//   {
//     id: 7,
//     name: "Benzene",
//     link: "/price-trends/benzene-2",
//   },
//   {
//     id: 8,
//     name: "Chloroform",
//     link: "/price-trends/chloroform-2",
//   },
//   {
//     id: 9,
//     name: "Dichloromethane",
//     link: "/price-trends/dichloromethane-2",
//   },
//   {
//     id: 10,
//     name: "Ethanol",
//     link: "/price-trends/ethanol-2",
//   },
//   {
//     id: 11,
//     name: "Acetonitrile",
//     link: "/price-trends/acetonitrile-3",
//   },
//   {
//     id: 12,
//     name: "Benzene",
//     link: "/price-trends/benzene-3",
//   },
//   {
//     id: 13,
//     name: "Chloroform",
//     link: "/price-trends/chloroform-3",
//   },
//   {
//     id: 14,
//     name: "Dichloromethane",
//     link: "/price-trends/dichloromethane-3",
//   },
//   {
//     id: 15,
//     name: "Ethanol",
//     link: "/price-trends/ethanol-3",
//   },
// ];
