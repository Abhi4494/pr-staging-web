"use client";

import React, { use, useEffect } from "react";

import Application from "@/components/ui/sections/preseability-report/application";
import PreseabilityReportBanner from "@/components/ui/sections/preseability-report/Banner";
import ExtLinks from "@/components/ui/sections/preseability-report/ExtLinks";
import ManufacturingDetails from "@/components/ui/sections/preseability-report/ManufacturingDetails";
import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
import ProductDetails from "@/components/ui/sections/preseability-report/ProductDetails";
import ProductOverview from "@/components/ui/sections/preseability-report/ProductOverview";
import Report from "@/components/ui/sections/preseability-report/Report";
import SectionLinks from "@/components/ui/sections/preseability-report/SectionLinks";
import { fetchPostProductsDetail } from "@/lib/pcr/api";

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
  const [productDetails, setProductDetails] = React.useState<
    Record<string, unknown>
  >({});

  useEffect(() => {
    const bodyData = {
      url: slug,
    };
    async function loadProductDetails() {
      const resp = await fetchPostProductsDetail(bodyData);
      setProductDetails(resp as Record<string, unknown>);
    }
    loadProductDetails();
  }, [slug]);

  // const isMetaDataAvailable = metaData && Object.values(metaData).length > 0;

  return (
    <>
      <PreseabilityReportBanner productName={productName} />
      <ExtLinks />
      <SectionLinks seclinks={seclinks} />
      <ProductOverview
        productName={productName}
        overview={productDetails.productOverview as string | TrustedHTML}
        pricingDetails={
          productDetails.pricingDetails as Record<string, string | number>[]
        }
      />
      <ProductDetails
        productName={productName}
        reportDetails={productDetails.reportDetails as string | TrustedHTML}
      />
      <Application />
      <ManufacturingDetails productName={productName} />
      <Report
        productName={productName}
        reportList={productDetails.reportList as Record<string, unknown>[]}
        faqs={productDetails.keyQuestions as string | TrustedHTML}
      />
      <PricingDetails
        pricingDetails={
          productDetails.pricingDetails as Record<string, string | number>[]
        }
      />
      <OrderReport />
    </>
  );
}

export default PreseabilityReportDetail;
