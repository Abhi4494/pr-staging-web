"use client";
import React from "react";
import Image from "next/image";
import { useState } from "react";
import Button from "../../common/Button";
import Counter from "../../common/Counter";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { pathForPriceTrendProduct } from "@/lib/price-trends/lang";
import Btn from "../../common/Btn";
// CHANGED: DashboardInclusion usage is commented out below, so its import is disabled
// to satisfy no-unused-vars (kept for future re-enable)
// import DashboardInclusion from "./DashboardInclusion";

// main===comp====
const ProcurementBasement = () => {
  const { url, staticWords, langCode } = usePriceTrendProduct();

  // Subscribe-CTA pricerequest deep-link. Built via the shared PT URL builder
  // so a localized route gets /{lang}/resource-center/{url}-price-trends/
  // pricerequest while EN stays un-prefixed (the builder defaults to EN and
  // adds the "-price-trends" suffix from the bare `url`).
  //
  // ORIGINAL (relative, EN-only — `${url}-price-trends/pricerequest`; resolved
  // correctly on the EN detail page only by relative-URL coincidence and never
  // carried the lang prefix):
  //   href={`${url}-price-trends/pricerequest`}
  const subscribeHref = url
    ? pathForPriceTrendProduct(url, langCode || "EN", "pricerequest")
    : "#";

  const {
    procurementDatabaseDescription,
    procurementResourceDatabase,
    login,
    subscribe_button,
  } = staticWords || {};

  const heading =
    procurementResourceDatabase || "Procurement Resource Database";
  const description =
    procurementDatabaseDescription ||
    `Turn price intelligence into action with the Procurement
      Resource Database. Log in or subscribe to unlock live price
      trends, historical charts, supplier databases, cost curves, and
      analyst-backed insights across chemicals, agriculture, energy,
      packaging, and more. Use these tools to benchmark your
      contracts, plan budgets with confidence, and stay ahead of
      market moves on every product you buy.`;
  const loginText = login || "Login";
  const subscribeText = subscribe_button || "Subscribe";
  // new-bg-for-proc-base
  return (
    <>
      <section className="w-full py-[25px] md:py-[50px] text-justify">
        <div className="text-center rounded-md">
          <h2 className="text-purple-1 font-light stn-h2 mb-5 md:mb-12">
            {heading || "Procurement Resource Database"}
          </h2>

          <div className="flex flex-col lg:flex-row backdrop-blur-sm items-center justify-center bg-gray-1 rounded-lg">
            <div className="w-full lg:w-1/2">
              <Image
                // CHANGED: swapped the database mockup image from mockup.webp → dashboard2.webp
                // src="/price-trend-products/mockup.webp"
                src={"/price-trend-products/dashboard2.webp"}
                alt="Laptop screen"
                width={600}
                height={400}
                className="rounded w-full h-full object-center"
              />
            </div>

            <div className="w-full lg:w-1/2 mt-6 lg:mt-0 p-5 lg:p-8 text-justify">
              <p className="text-black-1 leading-[1.8] mb-6">
                {description ||
                  `Turn price intelligence into action with the Procurement
                Resource Database. Log in or subscribe to unlock live price
                trends, historical charts, supplier databases, cost curves, and
                analyst-backed insights across chemicals, agriculture, energy,
                packaging, and more. Use these tools to benchmark your
                contracts, plan budgets with confidence, and stay ahead of
                market moves on every product you buy.`}
              </p>

              <div className="flex items-center flex-wrap md:flex-none gap-4">
                <Btn
                  href={"https://www.procurementresource.com/account/login"}
                  pressScale={0.97}
                  className="text-center flex-1 border border-purple-1 text-purple-1 px-6 py-4 rounded-full font-medium hover:bg-purple-1 hover:text-white transition ease-in-out"
                >
                  {loginText || "Login"}
                </Btn>
                <Btn
                  href={subscribeHref}
                  pressScale={0.97}
                  className="text-center flex-1 border border-purple-1 text-purple-1 px-6 py-4 rounded-full font-medium hover:bg-purple-1 hover:text-white transition ease-in-out"
                >
                  {subscribeText || "Subscribe"}
                </Btn>
              </div>

              {/* <p className="text-base text-black-2 mt-4">
              Subscription starting from{" "}
              <span className="text-purple-1 text-lg font-semibold mx-0.5">
                $399
              </span>{" "}
              per product per region
            </p> */}
            </div>
          </div>
        </div>
      </section>

      {/* CHANGED: DashboardInclusion section hidden for now (commented out, kept for future re-enable) */}
      {/* <DashboardInclusion /> */}
      <ReportsCounterPrice />
    </>
  );
};

export default ProcurementBasement;
// main===com==end ====

export const content = {
  navs: [
    { id: 1, label: "Historical Price Trends", isActive: false, href: "#" },
    { id: 2, label: "Analysis Covered", isActive: true, href: "#" },
    { id: 3, label: "Region Covered", isActive: false, href: "#" },
  ],
};

type procurementTabsProps = {
  className?: string;
  content: typeof content;
};

export const ProcurementTabs = ({
  className,
  content,
}: procurementTabsProps) => {
  const { navs } = content;
  const [navContent, setNavContent] = useState(navs);
  const [activeTab, setActiveTab] = useState(navs.find((nav) => nav.isActive));

  return (
    <div className="bg-white max-w-5xl md:mt-10 mx-auto px-4 py-6 rounded-3xl md:px-4 md:py-6">
      <div className="space-y-10">
        <nav className="flex justify-center">
          <ul
            className={`flex flex-wrap items-center justify-center gap-2 price-proc py-2 px-2  ${className}`}
          >
            {navContent.map(
              (nav: {
                id: number;
                isActive: boolean;
                href: string;
                label: string;
              }) => (
                <li
                  key={nav.id}
                  className={`cursor-pointer text-center px-4 py-2 text-base rounded-lg transition-colors ${
                    nav.isActive
                      ? "bg-purple-1  border-transparent text-white"
                      : "text-gray-6"
                  }`}
                >
                  <Button
                    label={nav.label}
                    classNames="w-full flex items-center justify-center"
                    labelclassName="capitalize"
                    onClick={() => {
                      setNavContent(
                        (
                          prev: {
                            id: number;
                            label: string;
                            isActive: boolean;
                            href: string;
                          }[],
                        ) =>
                          prev.map((tab) => ({
                            ...tab,
                            isActive: tab.id === nav.id,
                          })),
                      );
                      setActiveTab(nav);
                    }}
                  />
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="mx-2 h-full md:h-[340px]">
          {activeTab && (
            <div>
              {/* Content for Insider 1 (Image) */}
              {activeTab.id === 1 && (
                <div className="w-full h-full md:h-[340px]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Left Column */}
                    <div className="flex flex-col gap-4">
                      {/* Monthly Prices */}
                      <div className="relative rounded-xl overflow-hidden h-[160px] sm:h-[160px]">
                        <Image
                          src="/price-trend-products/month.webp"
                          alt="Monthly Coins"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4 z-10">
                          <h3 className="stn-h3 font-medium text-purple-1 main-inter">
                            Monthly Prices
                          </h3>
                        </div>
                      </div>

                      {/* Quarterly Prices */}
                      <div className="relative rounded-xl overflow-hidden h-[160px] sm:h-[160px]">
                        <Image
                          src="/price-trend-products/quarter.webp"
                          alt="Quarterly Coins"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4 z-10">
                          <h3 className="stn-h3 font-medium text-purple-1 main-inter">
                            Quarterly Prices
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Right Column (Yearly Prices) */}
                    <div className="relative rounded-xl overflow-hidden h-[336px]">
                      <Image
                        src="/price-trend-products/year.webp"
                        alt="Yearly Coins"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4 z-10">
                        <h3 className="stn-h3 font-medium text-purple-1 main-inter">
                          Yearly Prices
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Content for Insider 2 (Table) */}
              {activeTab.id === 2 && (
                <div className="w-full h-full md:h-[340px]">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    {/* Left Column */}
                    <div className="flex flex-col gap-3 w-full">
                      {[
                        "Historical Price trends- Region And Country Level",
                        "Price Forecast",
                        "Supply Demand Drivers",
                        "Key Players",
                        "Applications",
                      ].map((text, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-4 text-purple-1 text-sm md:text-lg font-medium rounded-lg py-4 px-5"
                        >
                          {text}
                        </div>
                      ))}
                    </div>

                    {/* Right Image */}
                    <div className="w-full h-full rounded-xl overflow-hidden">
                      <div className="relative w-full h-[348px]">
                        <Image
                          src="/price-trend-products/analysis-covered.webp"
                          alt="Analysis chart"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Content for Insider 3 (List) */}
              {activeTab.id === 3 && (
                <div className="w-full h-full md:h-[340px]">
                  <div className="relative flex justify-center items-center">
                    <Image
                      src="/price-trend-products/map.webp"
                      alt="map"
                      width={708}
                      height={335}
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ReportsCounterPrice = () => {
  const { counterValues, staticWords } = usePriceTrendProduct();

  const { products, regions, subscriptions } = staticWords || {};
  const counterArray = [
    {
      id: 1,
      label: products || "Products",
      count: counterValues?.total_products,
      show: !!counterValues?.total_products,
    },
    {
      id: 2,
      label: regions || "Regions",
      count: 100,
      show: true,
    },
    {
      id: 3,
      label: subscriptions || "Subscriptions",
      count: counterValues?.Subscriptions,
      show: !!counterValues?.Subscriptions,
    },
  ];
  // const count = 3133;
  return (
    <>
      <section>
        <div className="py-[25px] md:py-[50px] stn-pad-x md:max-w-5xl lg:max-w-6xl xl:max-w-7xl text-center mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {counterArray.map(({ label, count, show }, index) => (
              <div
                key={index}
                className={`${
                  show ? "" : "hidden"
                } flex flex-col items-center p-4 shadow-[0_1px_12px_0_#E5E3FF] bg-gray-1 border border-gray-4 rounded-2xl`}
              >
                <div className="text-purple-3 font-bold main-inter text-[30px] md:text-[40px] ">
                  {/* W3C: <Counter/> renders a <p>, which is not allowed
                      inside <span>. Was <span className="flex items-center">
                      — a div with the same `flex` class lays out identically. */}
                  <div className="flex items-center">
                    <Counter target={count as number} duration={1000} />
                    <span>+</span>
                  </div>
                </div>
                <p className="text-black-2 text-lg md:text-2xl">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
