"use client";
import { useState } from "react";
import { ArrowUpRight, SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import Tooltip from "@/components/common/Tooltip";

const commodityTabs = ["Metal", "Energy", "Chemical", "Sustainability"];
const reportTabs = [
  "Price trend",
  "Production Cost Report",
  "Manufacturing Reports",
];

const priceData = [
  { name: "Aluminum", trend: "up", price: "USD 2,400 / MT" },
  { name: "Natural Gas", trend: "up", price: "USD 2,400 / MT" },
  { name: "Steel", trend: "down", price: "USD 2,400 / MT" },
  { name: "Iron", trend: "up", price: "USD 2,400 / MT" },
  { name: "Iron", trend: "down", price: "USD 2,400 / MT" },
];

const reportData = new Array(5).fill(
  "Barium Nitrate Production Cost Breakup from Barium Carbonate"
);

export default function CommodityDashboard() {
  const [activeCommodityTab, setActiveCommodityTab] = useState("Metal");
  const [activeReportTab, setActiveReportTab] = useState("Price trend");

  return (
    <>
      <section className="commodity-dashboard-section">
        <div className="cd-container">
          <div className="rounded-lg flex lg:flex-row flex-col gap-6 px-[36px] tab-sm:p-4">
            {/* Commodity Price Database */}
            <div className="cd-price-container lg:w-[45%]">
              <div className="cd-tabs-header px-4 py-2">
                <div className="flex justify-between items-center mb-4 mob-sm:">
                  <h2 className="text-lg font-medium mob-sm:flex-1">
                    Commodity Price Database
                  </h2>
                  <Link
                    href={"/"}
                    className="xl:hidden flex tab-md:hidden tab-sm:flex  relative text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-2 hover:bg-purple-1 hover:text-white"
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
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 mob-sm:gap-1 mb-2 mob-sm:flex-wrap mob-sm:justify-around">
                    {commodityTabs.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveCommodityTab(tab)}
                        className={`text-sm px-4 desk-sm:px-2 py-1 rounded-[24px]  border border-transparent  ${
                          activeCommodityTab === tab
                            ? "text-white bg-purple-1 border-purple-1"
                            : "text-purple-1"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={"/"}
                    className="relative bottom-2 text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-3 hover:bg-purple-1 hover:text-white desk-sm:hidden tab-md:flex tab-sm:hidden"
                  >
                    View All
                  </Link>
                </div>
              </div>

              {/* Price List */}
              <div className="divide-y divide-gray-4  px-4 py-2">
                {priceData.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-3"
                  >
                    <span className="w-1/3 mob-sm:w-1/2 text-black-2">
                      {item.name}
                    </span>
                    <span className="w-1/3 mob-sm:hidden">
                      {/* Placeholder for graph */}
                      {/* <div
                        className={`h-4 w-20 rounded-sm ${
                          item.trend === "up" ? "bg-green-500" : "bg-red-500"
                        }`}
                      /> */}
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
                    </span>
                    <span className="w-1/3 mob-md:text-sm mob-sm:w-1/2 text-right text-black-1">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Report Section */}
            <div className="cd=report-container lg:w-[55%] border border-gray-4 rounded-lg">
              <div className="cd-tabs-header px-4 py-2">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Report</h2>
                  <Link
                    href={"/"}
                    className="xl:hidden flex tab-md:hidden tab-sm:flex relative text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-2 hover:bg-purple-1 hover:text-white"
                  >
                    View All
                  </Link>
                </div>

                {/* Tabs */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 mb-4 mob-sm:flex-wrap mob-md:flex-col mob-md:w-full">
                    {reportTabs.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveReportTab(tab)}
                        className={`text-sm px-4 desk-sm:px-2 mob-md:flex-1 py-1 rounded-[24px] border border-transparent ${
                          activeReportTab === tab
                            ? "text-white bg-purple-1 border-purple-1"
                            : "text-purple-1"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={"/"}
                    className="relative bottom-2 text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-3 hover:bg-purple-1 hover:text-white desk-sm:hidden tab-md:flex tab-sm:hidden"
                  >
                    View All
                  </Link>
                </div>
              </div>

              {/* Report List */}
              <div className="divide-y divide-gray-4 px-4 py-2">
                {reportData.map((text, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-3"
                  >
                    <span className="truncate w-4/5 mob-md:w-3/5 text-sm text-black-2">
                      {text}
                    </span>
                    <Link
                      href={"/"}
                      className="text-purple-2 flex items-center gap-1 hover:underline mob-md:text-sm"
                    >
                      <span>View</span>
                      <span className="bg-purple-1 rounded-full p-[3px_3px]">
                        <ArrowUpRight size={16} color={"#fff"} />
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
