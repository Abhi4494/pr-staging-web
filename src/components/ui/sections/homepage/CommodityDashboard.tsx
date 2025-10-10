"use client";
import React, { useRef, useState } from "react";
import { ArrowUpRight, SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import Tooltip from "@/components/ui/common/Tooltip";
import {
  API_COMMODITY_HOME_PAGE,
  API_MCR_Reports_List_TYPE,
  API_PCR_Reports_List_TYPE,
  API_Price_Trend_List_TYPE,
} from "@/types";

interface MCRReport extends API_MCR_Reports_List_TYPE {
  name: string;
}
interface PCRReport extends API_PCR_Reports_List_TYPE {
  name: string;
}
interface PriceTrendProduct extends API_Price_Trend_List_TYPE {
  name: string;
}

type Props = {
  commodityData: API_COMMODITY_HOME_PAGE;
  reportData: {
    mcrReportsList: MCRReport[];
    pcrReportsList: PCRReport[];
    priceTrendProductList: PriceTrendProduct[];
  };
};

export default function CommodityDashboard(props: Props) {
  const {
    commodityData: { CommodityPriceDatabase: commodityPriceDatabase = [] },
    reportData,
  } = props;
  // console.log(commodityPriceDatabase, "wkjfdn");
  const isCommoditySectionPresent = commodityPriceDatabase.length > 0;
  const isReportSectionPresent = true;
  const showSection = isCommoditySectionPresent || isReportSectionPresent;
  // / Create an array of refs using a single useRef outside of map
  const commodityRefs = useRef(
    commodityPriceDatabase.map(() => React.createRef<HTMLButtonElement>())
  );
  const reportRefs = useRef(
    Object.keys(reportData).map(() => React.createRef<HTMLButtonElement>())
  );
  const commodityTabsApi = commodityPriceDatabase.map((item, index) => {
    return {
      ...item.category,
      ref: commodityRefs.current[index],
    };
  });

  type ReportDataKey = keyof typeof reportData;
  const reportList = (Object.keys(reportData) as ReportDataKey[]).map(
    (key, index) => {
      if (Array.isArray(reportData[key]) && reportData[key].length > 0) {
        const tabName = key.includes("pcr")
          ? "Production Cost Report"
          : key.includes("mcr")
          ? "Manufacturing Reports"
          : key.includes("price")
          ? "Price trend"
          : "";
        // Your logic here
        return {
          reportlist: reportData[`${key}`],
          reportTab: { index, tabName, ref: reportRefs.current?.[index] },
        };
      }
    }
  );
  const [activeCommodityTab, setActiveCommodityTab] = useState(
    commodityPriceDatabase[0].category
  );
  const [activeCommodityPriceData, setActiveCommodityPriceData] = useState(
    commodityPriceDatabase[0].ProductData
  );
  const [activeReportTab, setActiveReportTab] = useState(
    reportList[0]?.reportTab
  );
  const [activeReportList, setActiveReportList] = useState(
    reportList[0]?.reportlist
  );

  // Function to scroll the tab into view
  const handleTabClick = (name: string, index: number) => {
    //find Clicked Tab
    const newActiveCommodity =
      commodityPriceDatabase.find((c) => {
        const category = c.category.CategoryName;
        return category === name;
      }) ?? commodityPriceDatabase[0];

    //Set Clicked Tab and Price Data
    setActiveCommodityTab(newActiveCommodity.category);
    setActiveCommodityPriceData(newActiveCommodity.ProductData);

    // Scroll to the selected tab
    commodityRefs.current[index].current?.scrollIntoView({
      behavior: "smooth", // Smooth scroll
      block: "nearest", // Align the tab to the center of the container
      inline: "center", // Align horizontally to the center
    });
  };

  // Function to scroll the tab into view
  const handleReportTabClick = (name: string, index: number) => {
    //find Clicked Tab
    const newReportType =
      reportList.find((report) => {
        const r = report?.reportTab.tabName;
        return r === name;
      }) ?? reportList[0];

    //Set Clicked Tab and Price Data
    setActiveReportTab(newReportType?.reportTab);
    setActiveReportList(newReportType?.reportlist);

    // Scroll to the selected tab
    reportRefs.current[index].current?.scrollIntoView({
      behavior: "smooth", // Smooth scroll
      block: "nearest", // Align the tab to the center of the container
      inline: "center", // Align horizontally to the center
    });
  };

  return (
    <>
      {showSection && (
        <section className="commodity-dashboard-section">
          <div className="cd-container">
            <div className="rounded-lg flex lg:flex-row flex-col justify-between gap-6 lg:gap-0 px-[36px] tab-sm:p-4 w-full overflow-hidden">
              {/* Commodity Price Database */}
              {isCommoditySectionPresent && (
                <div
                  className={`cd-price-container ${
                    isReportSectionPresent ? "lg:w-[45%]" : "w-full"
                  }`}
                >
                  <div className="cd-tabs-header px-4 py-2">
                    <div className="flex justify-between items-center mb-4 mob-sm:">
                      <h2 className="text-lg font-medium mob-sm:flex-1">
                        Commodity Price Database
                      </h2>
                      <Link
                        href={"/"}
                        className="!hidden xl:hidden flex tab-md:hidden tab-sm:flex  relative text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-2 hover:bg-purple-1 hover:text-white"
                      >
                        View All
                      </Link>
                      <span className="hidden ">
                        <Tooltip text={"View All"}>
                          <SquareArrowOutUpRight
                            size={15}
                            color={"var(--purple-2)"}
                          />
                        </Tooltip>
                      </span>
                    </div>

                    {/* Tabs */}
                    <div className="flex justify-between items-center overflow-x-auto scrollbar-hide w-full">
                      <div className="flex gap-4 mob-sm:gap-1 mb-2 ">
                        {commodityTabsApi.map((tab, index) => {
                          const activeCategoryName =
                            activeCommodityTab.CategoryName;
                          const isActiveTab =
                            activeCategoryName === tab.CategoryName;

                          return (
                            <button
                              key={tab.CategoryId}
                              ref={tab.ref ? tab.ref : undefined}
                              onClick={() =>
                                // setActiveCommodityTab(tab.CategoryName)
                                handleTabClick(tab.CategoryName, index)
                              }
                              className={`text-sm px-4 desk-sm:px-2 py-1 rounded-[24px] truncate  border border-transparent  ${
                                isActiveTab
                                  ? "text-white bg-purple-1 border-purple-1"
                                  : "text-purple-1"
                              }`}
                            >
                              {tab.CategoryName}
                            </button>
                          );
                        })}
                      </div>
                      <Link
                        href={"/"}
                        className="!hidden relative bottom-2 text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-3 hover:bg-purple-1 hover:text-white desk-sm:hidden tab-md:flex tab-sm:hidden"
                      >
                        View All
                      </Link>
                    </div>
                  </div>

                  {/* Price List */}
                  <div className="divide-y divide-gray-4 px-4 py-2 overflow-x-auto scrollbar-hide">
                    {activeCommodityPriceData.map((item, idx) => {
                      return (
                        <div
                          key={idx}
                          className="flex justify-between items-center py-3"
                        >
                          <span className="w-1/3 mob-sm:text-sm text-black-2 truncate">
                            {item.ProductName}
                          </span>
                          <div className="flex gap-1 md:gap-4 justify-start truncate">
                            <span className="flex-1 mob-md:text-sm mob-sm:w-1/2 text-right text-black-1">
                              {(item.price_index[0]?.NewPrice ?? 0).toFixed(2)}
                            </span>
                            <span className="text-black-2 text-sm">USD/MT</span>
                            <span className="text-black-2 text-sm">
                              {item.Region}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Report Section */}
              {isReportSectionPresent && (
                <div
                  className={`cd=report-container ${
                    isCommoditySectionPresent ? "lg:max-w-[53.1%]" : "w-full"
                  } w-full border border-gray-4 rounded-lg`}
                >
                  <div className="cd-tabs-header px-4 py-2">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">Report</h2>
                      <Link
                        href={"/"}
                        className="hidden! xl:hidden flex tab-md:hidden tab-sm:flex relative text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-2 hover:bg-purple-1 hover:text-white"
                      >
                        View All
                      </Link>
                    </div>

                    {/* Tabs */}
                    <div className="flex justify-between items-center">
                      <div className="flex gap-4 justify-between w-full mb-4 mob-md:w-full overflow-x-auto scrollbar-hide truncate">
                        {reportList.map((tab, index) => {
                          const isActiveTab =
                            tab?.reportTab.tabName === activeReportTab?.tabName;
                          return (
                            <button
                              key={tab?.reportTab.index}
                              ref={tab?.reportTab.ref}
                              onClick={() =>
                                handleReportTabClick(
                                  tab?.reportTab.tabName as string,
                                  index
                                )
                              }
                              className={`text-sm px-4 desk-sm:px-2 mob-md:flex-1 py-1 rounded-[24px] border border-transparent ${
                                isActiveTab
                                  ? "text-white bg-purple-1 border-purple-1"
                                  : "text-purple-1"
                              }`}
                            >
                              {tab?.reportTab.tabName}
                            </button>
                          );
                        })}
                      </div>
                      <Link
                        href={"/"}
                        className=" hidden! relative bottom-2 text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-3 hover:bg-purple-1 hover:text-white desk-sm:hidden tab-md:flex tab-sm:hidden"
                      >
                        View All
                      </Link>
                    </div>
                  </div>

                  {/* Report List */}
                  <div className="divide-y divide-gray-4 px-4 py-2 w-full">
                    {activeReportList?.map((report, i) => {
                      const activeTab = activeReportTab?.tabName;
                      const urlPrefix =
                        activeTab === "Manufacturing Reports"
                          ? "reports"
                          : activeTab === "Production Cost Report"
                          ? "cost-analysis"
                          : "resource-center";
                      // const {} = report;
                      return (
                        <div
                          key={i}
                          className="flex justify-between items-center py-3 w-full"
                        >
                          <span className="truncate w-3/5 mob-md:w-3/5 text-sm text-black-2">
                            {report.name}
                          </span>
                          <Link
                            href={`/${urlPrefix}/${report.Url}`}
                            className="text-purple-2 flex items-center gap-1 hover:underline text-sm"
                          >
                            <span>View</span>
                            <span className="bg-purple-2 rounded-full p-[3px_3px]">
                              <ArrowUpRight size={18} color={"#fff"} />
                            </span>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

{
  /* <span className="hidden w-1/3 mob-sm:hidden">
  {item.trend === "up" ? (
    <div className="w-[117px] h-[25px]">
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="92"
    height="20"
    viewBox="0 0 92 20"
    fill="none"
    >
        <path
          d="M0.5 18.75L11 7.25L19 18.75L26.5 10.25H32.5H37L48.5 7.25L61.5 4.75L71.5 10.25L91 1.25"
          stroke="#32C08B"
        />
      </svg>
    </div>
  ) : (
    <div className="w-[117px] h-[25px]">
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="92"
        height="20"
        viewBox="0 0 92 20"
        fill="none"
        >
        <path
        d="M91.5 18.75L81 7.25L73 18.75L65.5 10.25H59.5H55L43.5 7.25L30.5 4.75L20.5 10.25L1 1.25"
        stroke="#E40004"
        />
        </svg>
        </div>
      )}
      </span> */
}
// const commodityTabs = ["Metal", "Energy", "Chemical", "Sustainability"];
// const reportTabs = [
//   "Price trend",
//   "Production Cost Report",
//   "Manufacturing Reports",
// ];

// const priceData = [
//   { name: "Aluminum", trend: "up", price: "USD 2,400 / MT" },
//   { name: "Natural Gas", trend: "up", price: "USD 2,400 / MT" },
//   { name: "Steel", trend: "down", price: "USD 2,400 / MT" },
//   { name: "Iron", trend: "up", price: "USD 2,400 / MT" },
//   { name: "Iron", trend: "down", price: "USD 2,400 / MT" },
// ];

// const reportData = new Array(5).fill(
//   "Barium Nitrate Production Cost Breakup from Barium Carbonate"
// );
