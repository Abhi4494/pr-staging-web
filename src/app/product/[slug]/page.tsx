"use client";

import { use } from "react";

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

function PreseabilityReportDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const productName = slug.slice(0, 1).toUpperCase() + slug.slice(1);

  return (
    <>
      <PreseabilityReportBanner productName={productName} />
      <ExtLinks />
      <SectionLinks seclinks={seclinks} />
      <ProductOverview productName={productName} />
      <ProductDetails productName={productName} />
      <Application />
      <ManufacturingDetails productName={productName} />
      <Report productName={productName} />
      <PricingDetails />
      <OrderReport />
    </>
  );
}

export default PreseabilityReportDetail;
