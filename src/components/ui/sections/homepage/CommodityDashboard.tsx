"use client";
import React, { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  SquareArrowOutUpRight,
} from "lucide-react";
import Link from "next/link";
import Tooltip from "@/components/ui/common/Tooltip";
import {
  API_COMMODITY_HOME_PAGE,
  API_MCR_Reports_List_TYPE,
  API_PCR_Reports_List_TYPE,
  API_Price_Trend_List_TYPE,
} from "@/types";
import { scrollTabIntoView } from "@/utils/helpers";
import useAuth from "@/hooks/useAuth";
import CommodityDashboardSkeleton from "./skeletons/CommodityDashboardSkeleton";
import { fetchMCRReportsList } from "@/lib/mcr/api";
import { fetchPostReportList } from "@/lib/pcr/api";
import { fetchPostProducts } from "@/lib/common/api";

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
};

export default function CommodityDashboard(props: Props) {
  const {
    commodityData: { CommodityPriceDatabase: commodityPriceDatabase = [] },
  } = props;

  // ALL HOOKS MUST BE AT THE TOP - before any conditional returns
  const isUserLoggedIn = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [reportData, setReportData] = useState<{
    mcrReportsList: MCRReport[];
    pcrReportsList: PCRReport[];
    priceTrendProductList: PriceTrendProduct[];
  }>({
    mcrReportsList: [],
    pcrReportsList: [],
    priceTrendProductList: [],
  });

  const isCommoditySectionPresent = commodityPriceDatabase.length > 0;
  const isReportSectionPresent = Object.values(reportData).some(
    (report) => report.length > 0,
  );
  const showSection = isCommoditySectionPresent || isReportSectionPresent;
  // / Create an array of refs using a single useRef outside of map
  const commodityRefs = useRef(
    commodityPriceDatabase.map(() => React.createRef<HTMLButtonElement>()),
  );
  const reportRefs = useRef(
    Object.keys(reportData).map(() => React.createRef<HTMLButtonElement>()),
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
          ? "Production Cost Reports"
          : key.includes("mcr")
            ? "Manufacturing Plant Project Reports"
            : key.includes("price")
              ? "Price Trends"
              : "";
        const urlPrefix = key.includes("pcr")
          ? "cost-analysis"
          : key.includes("mcr")
            ? "reports"
            : key.includes("price")
              ? isUserLoggedIn
                ? "price-trend-dashboard"
                : "resource-center"
              : "";
        // Your logic here
        return {
          reportlist: reportData[`${key}`],
          reportTab: {
            index,
            tabName,
            url: urlPrefix,
            ref: reportRefs.current?.[index],
          },
        };
      }
    },
  );
  const [activeCommodityTab, setActiveCommodityTab] = useState(
    isCommoditySectionPresent
      ? commodityPriceDatabase[0].category || null
      : null,
  );
  const [activeCommodityPriceData, setActiveCommodityPriceData] = useState(
    isCommoditySectionPresent
      ? commodityPriceDatabase[0].ProductData || null
      : null,
  );
  const [activeReportTab, setActiveReportTab] = useState(
    reportList[0]?.reportTab || null,
  );
  const [activeReportList, setActiveReportList] = useState(
    reportList[0]?.reportlist || null,
  );

  const [isHovered, setIsHovered] = useState(false);
  const commoditySectionRef = useRef<HTMLDivElement | null>(null);

  const validReportTabs = reportList.filter((r): r is NonNullable<typeof r> =>
    Boolean(r?.reportlist?.length),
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
    setActiveReportTab(newReportType?.reportTab || null);
    setActiveReportList(newReportType?.reportlist || null);

    // Scroll to the selected tab
    reportRefs.current[index].current?.scrollIntoView({
      behavior: "smooth", // Smooth scroll
      block: "nearest", // Align the tab to the center of the container
      inline: "center", // Align horizontally to the center
    });
  };

  // function to handle Report Arrow Click
  const handleReportArrowClick = (direction: "left" | "right") => {
    if (!validReportTabs.length || !activeReportTab) return;

    const currentIndex = validReportTabs.findIndex(
      (r) => r.reportTab.tabName === activeReportTab.tabName,
    );

    if (currentIndex === -1) return;

    let nextIndex = direction === "right" ? currentIndex + 1 : currentIndex - 1;

    // loop around
    if (nextIndex < 0) nextIndex = validReportTabs.length - 1;
    if (nextIndex >= validReportTabs.length) nextIndex = 0;

    const nextReport = validReportTabs[nextIndex];

    // update state
    setActiveReportTab(nextReport.reportTab);
    setActiveReportList(nextReport.reportlist);

    // scroll tab into view
    const tabEl = nextReport.reportTab.ref?.current;
    if (tabEl) {
      scrollTabIntoView(tabEl, direction);
    }
  };

  React.useEffect(() => {
    const sectionEl = commoditySectionRef.current;
    if (!sectionEl) return;

    const handlePointerEnter = () => setIsHovered(true);
    const handlePointerLeave = () => setIsHovered(false);

    sectionEl.addEventListener("pointerenter", handlePointerEnter);
    sectionEl.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      sectionEl.removeEventListener("pointerenter", handlePointerEnter);
      sectionEl.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  // Auto-slide for commodity tabs
  React.useEffect(() => {
    if (!commodityPriceDatabase.length || isHovered) return;

    let currentIndex = commodityPriceDatabase.findIndex(
      (c) => c.category.CategoryName === activeCommodityTab?.CategoryName,
    );

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % commodityPriceDatabase.length;
      const nextCommodity = commodityPriceDatabase[currentIndex];

      setActiveCommodityTab(nextCommodity.category);
      setActiveCommodityPriceData(nextCommodity.ProductData);

      // Scroll tab into view
      const tabEl = commodityRefs.current[currentIndex].current;
      if (tabEl) {
        scrollTabIntoView(tabEl, "left");
      }
    }, 3000); // change tab every 5 seconds

    return () => clearInterval(interval);
  }, [commodityPriceDatabase, activeCommodityTab, isHovered]);

  // Fetch report data on client side
  React.useEffect(() => {
    async function loadReportData() {
      setIsLoading(true);

      const body = {
        category_id: "",
        search_text: "",
      };
      const params = {
        page: 1,
        limit: 5,
      };
      const mfgBody = {
        category_id: "",
        search_text: "",
        Url: "whey-manufacturing-plant-project-report,ammonia-manufacturing-plant-project-report,soda-ash-manufacturing-plant-project-report,laminaria-manufacturing-plant-project-report,cresol-manufacturing-plant-project-report",
      };

      // Fetch all 3 APIs concurrently using Promise.allSettled
      const results = await Promise.allSettled([
        fetchMCRReportsList(mfgBody),
        fetchPostReportList(body, params),
        fetchPostProducts(params, {
          ...body,
          product_type: "price-trend",
        }),
      ]);

      // Process MCR reports
      const mcrReportsList: MCRReport[] = [];
      const mcrReportsResponse =
        results[0].status === "fulfilled" ? results[0].value : null;
      if (
        mcrReportsResponse &&
        mcrReportsResponse.statusCode === 200 &&
        mcrReportsResponse.data &&
        mcrReportsResponse.data.length > 0
      ) {
        mcrReportsList.push(
          ...mcrReportsResponse.data.map((report: API_MCR_Reports_List_TYPE) => ({
            ...report,
            name: report.ShortTitle,
          }))
        );
      }

      // Process PCR reports
      const pcrReportsList: PCRReport[] = [];
      const pcrResponse =
        results[1].status === "fulfilled" ? results[1].value : null;
      if (
        pcrResponse &&
        typeof pcrResponse === "object" &&
        "data" in pcrResponse &&
        pcrResponse.data &&
        Array.isArray(pcrResponse.data) &&
        pcrResponse.data.length > 0
      ) {
        pcrReportsList.push(
          ...pcrResponse.data.map((report: API_PCR_Reports_List_TYPE) => ({
            ...report,
            name: report.ShortName,
          }))
        );
      }

      // Process price trend products
      const priceTrendProductList: PriceTrendProduct[] = [];
      const priceTrendResponse =
        results[2].status === "fulfilled" ? results[2].value : null;
      if (
        priceTrendResponse &&
        priceTrendResponse.statusCode === 200 &&
        priceTrendResponse.data &&
        priceTrendResponse.data.length > 0
      ) {
        priceTrendProductList.push(
          ...priceTrendResponse.data.map((report: API_Price_Trend_List_TYPE) => ({
            ...report,
            name: report.Name,
          }))
        );
      }

      const newReportData = {
        mcrReportsList,
        pcrReportsList,
        priceTrendProductList,
      };

      setReportData(newReportData);

      // Set default active report tab to the first available tab
      const reportKeys = Object.keys(newReportData) as (keyof typeof newReportData)[];
      const firstAvailableReport = reportKeys.find(
        (key) => Array.isArray(newReportData[key]) && newReportData[key].length > 0
      );

      if (firstAvailableReport) {
        const tabName = firstAvailableReport.includes("pcr")
          ? "Production Cost Reports"
          : firstAvailableReport.includes("mcr")
            ? "Manufacturing Plant Project Reports"
            : firstAvailableReport.includes("price")
              ? "Price Trends"
              : "";
        const urlPrefix = firstAvailableReport.includes("pcr")
          ? "cost-analysis"
          : firstAvailableReport.includes("mcr")
            ? "reports"
            : firstAvailableReport.includes("price")
              ? isUserLoggedIn
                ? "price-trend-dashboard"
                : "resource-center"
              : "";

        setActiveReportTab({
          index: 0,
          tabName,
          url: urlPrefix,
          ref: reportRefs.current?.[0],
        });
        setActiveReportList(newReportData[firstAvailableReport]);
      }

      setIsLoading(false);
    }

    loadReportData();
  }, [isUserLoggedIn]);

  // Show skeleton while loading report data
  if (isLoading) {
    return (
      <div className="stn-pad-x">
        <CommodityDashboardSkeleton />
      </div>
    );
  }

  const handleCommodityArrowClick = (direction: "left" | "right") => {
    if (!commodityPriceDatabase.length || !activeCommodityTab) return;

    const currentIndex = commodityPriceDatabase.findIndex(
      (c) => c.category.CategoryName === activeCommodityTab.CategoryName,
    );

    if (currentIndex === -1) return;

    let nextIndex = direction === "right" ? currentIndex + 1 : currentIndex - 1;

    // loop around
    if (nextIndex < 0) nextIndex = commodityPriceDatabase.length - 1;
    if (nextIndex >= commodityPriceDatabase.length) nextIndex = 0;

    const nextCommodity = commodityPriceDatabase[nextIndex];

    // update state
    setActiveCommodityTab(nextCommodity.category);
    setActiveCommodityPriceData(nextCommodity.ProductData);

    // scroll tab into view
    const tabEl = commodityRefs.current[nextIndex]?.current;
    if (tabEl) {
      scrollTabIntoView(tabEl, direction);
    }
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
                  ref={commoditySectionRef}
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
                      <div className="flex gap-1">
                        <button
                          className="bg-purple-1 rounded-full flex justify-center p-1 scale-80"
                          onClick={() => handleCommodityArrowClick("left")}
                        >
                          <ArrowLeft color="white" />
                        </button>
                        <button
                          className="bg-purple-1 rounded-full flex justify-center p-1 scale-80"
                          onClick={() => handleCommodityArrowClick("right")}
                        >
                          <ArrowRight color="white" />
                        </button>
                      </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex justify-between items-center overflow-x-auto scrollbar-hide w-full">
                      <div className="flex gap-4 mob-sm:gap-1 mb-4 ">
                        {commodityTabsApi.map((tab, index) => {
                          const activeCategoryName =
                            activeCommodityTab?.CategoryName;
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
                  <div className="overflow-x-auto scrollbar-hide px-4 py-2">
                    <div className="divide-y divide-gray-4 min-w-max ">
                      {/* Table header */}
                      <div className="flex gap-2 items-center py-3 text-left min-w-max text-black-1 font-medium text-sm">
                        <span className="flex-shrink-0 w-35 truncate">
                          {"Product"}
                        </span>
                        <span className="flex-shrink-0 w-20 flex-grow-1 whitespace-nowrap">
                          {"M-o-M"}
                        </span>
                        <span className="flex-shrink-0 w-20 flex-grow-1 whitespace-nowrap">
                          {"Price"}
                        </span>
                        <span className="flex-shrink-0 w-20 flex-grow-1 whitespace-nowrap">
                          {"UOM"}
                        </span>
                        <span className="flex-shrink-0 w-20 flex-grow-1 whitespace-nowrap">
                          {"Region"}
                        </span>
                        <span className="flex-shrink-0 w-20 flex-grow-1 whitespace-nowrap">
                          {"Incoterm"}
                        </span>
                      </div>
                      {/* Table Data */}
                      {activeCommodityPriceData?.map((item, idx) => {
                        const trend = Number(item.mom_cal_value);
                        const trendIcon =
                          trend === 0 ? (
                            "N/A"
                          ) : trend > 0 ? (
                            <span className="flex items-center gap-1 text-trend-down">
                              {trend}%
                              <ArrowUp size={15} color="var(--trend-down)" />
                            </span>
                          ) : (
                            <span className="flex -translate-x-2 items-center gap-1 text-trend-up">
                              {trend}%
                              <ArrowDown size={15} color="var(--trend-up)" />
                            </span>
                          );

                        const productUrl = isUserLoggedIn
                          ? `price-trend-dashboard/${item.ProductUrl.replace("-price-trends", "")}`
                          : `/resource-center/${item.ProductUrl}`;

                        return (
                          <div
                            key={idx}
                            className="flex gap-2 items-center py-3 text-left min-w-max text-black-2 text-sm"
                          >
                            <Link
                              href={productUrl}
                              className="text-purple-1 hover:underline hover:font-medium flex-shrink-0 w-35 flex truncate"
                            >
                              {item.ProductName}
                            </Link>
                            <span className="flex-shrink-0 flex-grow-1 w-20 whitespace-nowrap">
                              {trendIcon}
                            </span>
                            <span className="flex-shrink-0 flex-grow-1 w-20 whitespace-nowrap">
                              {(item.price_index[0]?.NewPrice ?? 0).toFixed(2)}
                            </span>
                            <span className="flex-shrink-0 flex-grow-1 w-20 whitespace-nowrap">
                              {item.Unit || "N/A"}
                            </span>
                            <span className="flex-shrink-0 flex-grow-1 w-20 whitespace-nowrap">
                              {item.Region || "N/A"}
                            </span>
                            <span className="flex-shrink-0 flex-grow-1 w-20 whitespace-nowrap">
                              {item.Incoterm || "N/A"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* View All Button */}
                  <div className="flex justify-end px-4 pb-4">
                    {/* activeReportTab */}
                    <Link
                      href={{
                        pathname: "/resource-center",
                        query: { cat: activeCommodityTab?.CategoryId },
                      }}
                      className="text-white text flex items-center gap-1 hover:underline text-sm rounded-lg bg-purple-1 p-[3px_6px]"
                    >
                      View All
                    </Link>
                  </div>
                </div>
              )}

              {/* Report Section */}
              {isReportSectionPresent && (
                <div
                  className={`cd=report-container flex flex-col justify-between ${
                    isCommoditySectionPresent ? "lg:max-w-[53.1%]" : "w-full"
                  } w-full border border-gray-4 rounded-lg`}
                >
                  <div className="cd-tabs-header px-4 py-2">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">Reports</h2>
                      <div className="min-[1360px]:hidden flex gap-1">
                        <button
                          className="bg-purple-1 rounded-full flex justify-center p-1 scale-80"
                          onClick={() => {
                            handleReportArrowClick("left");
                          }}
                        >
                          <ArrowLeft color="white" />
                        </button>
                        <button
                          className="bg-purple-1 rounded-full flex justify-center p-1 scale-80"
                          onClick={() => {
                            handleReportArrowClick("right");
                          }}
                        >
                          <ArrowRight color="white" />
                        </button>
                      </div>
                      <Link
                        href={"/"}
                        className="hidden! xl:hidden flex tab-md:hidden tab-sm:flex relative text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-2 hover:bg-purple-1 hover:text-white"
                      >
                        View All
                      </Link>
                    </div>

                    {/* Tabs */}
                    <div className="flex justify-between items-center">
                      <div className="flex gap-1 justify-between w-full mb-4 mob-md:w-full overflow-x-auto scrollbar-hide truncate">
                        {reportList.map((tab, index) => {
                          const isActiveTab =
                            tab?.reportTab.tabName === activeReportTab?.tabName;
                          const isDataPresent =
                            tab?.reportlist && tab?.reportlist.length > 0;
                          return (
                            isDataPresent && (
                              <button
                                key={tab?.reportTab.index}
                                ref={tab?.reportTab.ref}
                                onClick={() =>
                                  handleReportTabClick(
                                    tab?.reportTab.tabName as string,
                                    index,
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
                            )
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
                        activeTab === "Manufacturing Plant Project Reports"
                          ? "reports"
                          : activeTab === "Production Cost Reports"
                            ? "cost-analysis"
                            : isUserLoggedIn
                              ? "price-trend-dashboard"
                              : "resource-center";
                      // const {} = report;
                      return (
                        <div
                          key={i}
                          className="flex justify-between gap-2 items-center py-3 w-full"
                        >
                          <span className="truncate w-full text-sm text-black-2">
                            {report.name}
                          </span>
                          <Link
                            href={`/${urlPrefix}/${report.Url}${
                              urlPrefix === "resource-center"
                                ? `-price-trends`
                                : ""
                            }`}
                            className="text-white text flex items-center gap-1 hover:underline text-sm rounded-lg bg-purple-1 p-[3px_6px]"
                          >
                            <span>View</span>
                            <span className="hidden">
                              <ArrowUpRight size={18} color={"#fff"} />
                            </span>
                          </Link>
                        </div>
                      );
                    })}
                  </div>

                  {/* View All Button */}
                  <div className="flex justify-end px-4 pb-4">
                    {/* activeReportTab */}
                    <Link
                      href={`/${activeReportTab?.url}`}
                      className="text-white text flex items-center gap-1 hover:underline text-sm rounded-lg bg-purple-1 p-[3px_6px]"
                    >
                      View All
                    </Link>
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

{
  /* <span className="w-max whitespace-nowrap text-left mob-sm:text-sm text-black-2"> */
}
{
  /* <span className="w-max flex justify-end mob-sm:text-sm text-black-2"> */
}
{
  /* <span className="mob-md:text-sm text-black-1"> */
}
{
  /* <span className=" text-black-2 text-sm"> */
}
{
  /* <span className="text-black-2 text-sm"> */
}
{
  /* <span className=" text-black-2 text-sm whitespace-nowrap"> */
}
{
  /* <div className="flex gap-1 md:gap-4 justify-start truncate">
  </div> */
}

{
  /* <div className="flex justify-between gap-1">
                      <button className="bg-purple-1 rounded-full flex justify-center p-1 mb-4">
                        <ChevronLeft color="white" />
                      </button>
                      <button className="bg-purple-1 rounded-full flex justify-center p-1 mb-4">
                        <ChevronRight color="white" />
                      </button>
                    </div> */
}

// {/* <div className="overflow-x-auto scrollbar-hide px-4 py-2">
//   <div className="divide-y divide-gray-4 min-w-max ">
//     {/* Table header */}
//     <div className="flex gap-2 items-center py-3 text-left min-w-max text-black-1 font-medium text-sm">
//       <span className="flex-shrink-0 flex-grow-1 flex truncate">
//         {"Product"}
//       </span>
//       <span className="flex-shrink-0 w-14 pl-[10px] flex justify-left whitespace-nowrap">
//         {"%Change"}
//       </span>
//       <span className="flex-shrink-0 w-20 pl-8 whitespace-nowrap">
//         {"Price"}
//       </span>
//       <span className=" flex-shrink-0 w-20 pl-6 whitespace-nowrap">
//         {"UOM"}
//       </span>
//       <span className="flex-shrink-0 w-20 pl-6 whitespace-nowrap">
//         {"Region"}
//       </span>
//       <span className="flex-shrink-0 w-20 pl-6 whitespace-nowrap">
//         {"Incoterm"}
//       </span>
//     </div>
//     {/* Table Data */}
//     {activeCommodityPriceData?.map((item, idx) => {
//       const trend = Number(item.cal_value);
//       const trendIcon =
//         trend === 0 ? (
//           "N/A"
//         ) : trend > 0 ? (
//           <span className="flex items-center gap-1 text-trend-down">
//             {trend}
//             <ArrowUp size={15} color="var(--trend-down)" />
//           </span>
//         ) : (
//           <span className="flex -translate-x-2 items-center gap-1 text-trend-up">
//             {trend}
//             <ArrowDown size={15} color="var(--trend-up)" />
//           </span>
//         );

//       return (
//         <div
//           key={idx}
//           className="flex gap-2 items-center py-3 text-left min-w-max text-black-2 text-sm"
//         >
//           <span className="flex-shrink-0 flex-grow-1 flex truncate">
//             {item.ProductName}
//           </span>
//           <span className="flex-shrink-0 w-14 flex justify-center whitespace-nowrap">
//             <span className="flex justify-left w-1/2">
//               {trendIcon}
//             </span>
//           </span>
//           <span className="flex-shrink-0 w-20 pl-8 whitespace-nowrap">
//             {(item.price_index[0]?.NewPrice ?? 0).toFixed(2)}
//           </span>
//           <span className=" flex-shrink-0 w-20 pl-6 whitespace-nowrap">
//             {item.Unit || "N/A"}
//           </span>
//           <span className="flex-shrink-0 w-20 pl-6 whitespace-nowrap">
//             {item.Region || "N/A"}
//           </span>
//           <span className="flex-shrink-0 w-20 pl-6 whitespace-nowrap">
//             {item.Incoterm || "N/A"}
//           </span>
//         </div>
//       );
//     })}
//   </div>
// </div> */}
