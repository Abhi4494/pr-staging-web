"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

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
          <div className="rounded-lg  grid grid-cols-1  md:grid-cols-2 gap-6 px-[36px] tab-sm:p-4">
            {/* Commodity Price Database */}
            <div className="cd-price-container">
              <div className="cd-tabs-header px-4 py-2">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">
                    Commodity Price Database
                  </h2>
                </div>

                {/* Tabs */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 mb-2">
                    {commodityTabs.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveCommodityTab(tab)}
                        className={`text-sm px-4 py-1 rounded-[24px] ${
                          activeCommodityTab === tab
                            ? "text-white bg-purple-1 border border-purple-1"
                            : "text-purple-1"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <button className="relative bottom-2 text-sm text-purple-1 font-medium border border-purple-1 rounded-[24px] py-1 px-3 hover:bg-purple-1 hover:text-white">
                    View All
                  </button>
                </div>
              </div>

              {/* Price List */}
              <div className="divide-y divide-gray-200  px-4 py-2">
                {priceData.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-3"
                  >
                    <span className="w-1/3">{item.name}</span>
                    <span className="w-1/3">
                      {/* Placeholder for graph */}
                      <div
                        className={`h-4 w-20 rounded-sm ${
                          item.trend === "up" ? "bg-green-500" : "bg-red-500"
                        }`}
                      />
                    </span>
                    <span className="w-1/3 text-right">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Report Section */}
            <div className="bg-gradient-to-b from-purple-100 to-white rounded-xl shadow-md p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Report</h2>
                <button className="text-sm text-purple-600 font-medium hover:underline">
                  View All
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 mb-4">
                {reportTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveReportTab(tab)}
                    className={`text-sm ${
                      activeReportTab === tab
                        ? "text-white bg-purple-600 px-3 py-1 rounded-full"
                        : "text-purple-600"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Report List */}
              <div className="divide-y divide-gray-200">
                {reportData.map((text, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-3"
                  >
                    <span className="truncate w-4/5 text-sm">{text}</span>
                    <button className="text-purple-600 flex items-center gap-1 hover:underline">
                      View <ArrowUpRight size={16} />
                    </button>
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
