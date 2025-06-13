"use client";
import Application from "@/components/ui/sections/preseability-report/application";
// import { useEffect, useRef, useState } from "react";
import PreseabilityReportBanner from "@/components/ui/sections/preseability-report/Banner";
import ExtLinks from "@/components/ui/sections/preseability-report/ExtLinks";
import ManufacturingDetails from "@/components/ui/sections/preseability-report/ManufacturingDetails";
import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
import ProductDetails from "@/components/ui/sections/preseability-report/ProductDetails";
import ProductOverview from "@/components/ui/sections/preseability-report/ProductOverview";
import Report from "@/components/ui/sections/preseability-report/Report";
import SectionLinks from "@/components/ui/sections/preseability-report/SectionLinks";

const seclinks = [
  {
    index: 1,
    secId: "product-overview-section",
    label: "Product Overview",
    isActive: false,
  },
  {
    index: 2,
    secId: "application-section",
    label: "Application",
    isActive: false,
  },
  {
    index: 3,
    secId: "manufacturing-details-section",
    label: "Manufacturing Details",
    isActive: false,
  },
  {
    index: 4,
    secId: "reports-section",
    label: "Reports",
    isActive: false,
  },
  {
    index: 5,
    secId: "pricing-details-section",
    label: "Pricing Details",
    isActive: false,
  },
];

function PreseabilityReportDetail() {
  return (
    <>
      <PreseabilityReportBanner />
      <ExtLinks />
      {/* <section className="heading px-[36px] py-4 tab-sm:px-4 mt-[-50px] mb-0">
        <h1 className="stn-h2 text-capitalize text-purple-1">
          What are you looking for
        </h1>
      </section> */}
      <SectionLinks seclinks={seclinks} />
      <ProductOverview />
      <ProductDetails />
      <Application />
      <ManufacturingDetails />
      <Report />
      <PricingDetails />
      <OrderReport />
      {/* <section
        id="product-overview-section"
        className="min-h-screen p-10 bg-gray-100 scroll-mt-25"
      >
        <h2 className="text-xl font-bold">Overview</h2>
      </section>

      <section
        id="application-section"
        className="min-h-screen p-10 bg-gray-200 scroll-mt-25"
      >
        <h2 className="text-xl font-bold">Features</h2>
      </section>

      <section
        id="manufacturing-details-section"
        className="min-h-screen p-10 bg-gray-300 scroll-mt-25"
      >
        <h2 className="text-xl font-bold">Pricing</h2>
      </section>

      <section
        id="reports-section"
        className="min-h-screen p-10 bg-gray-400 scroll-mt-25"
      >
        <h2 className="text-xl font-bold">FAQ</h2>
      </section>

      <section
        id="pricing-details-section"
        className="min-h-screen p-10 bg-gray-400 scroll-mt-25"
      >
        <h2 className="text-xl font-bold">FAQ</h2>
      </section> */}

      {/* <div style={{ height: "2000px" }}></div> */}
    </>
  );
}

export default PreseabilityReportDetail;
