"use client";

import React, { use } from "react";

// import Application from "@/components/ui/sections/preseability-report/application";
// import PreseabilityReportBanner from "@/components/ui/sections/preseability-report/Banner";
// import ExtLinks from "@/components/ui/sections/preseability-report/ExtLinks";
// // import ManufacturingDetails from "@/components/ui/sections/preseability-report/ManufacturingDetails";
// import OrderReport from "@/components/ui/sections/preseability-report/OrderReport";
// import PricingDetails from "@/components/ui/sections/preseability-report/PricingDetails";
// import SectionLinks from "@/components/ui/sections/preseability-report/SectionLinks";
// // import LoaderV3 from "@/components/ui/common/loader/LoaderV3";
// import RenderPopUp from "@/components/ui/common/popups";
import ProductDetails from "@/components/ui/sections/preseability-report/ProductDetails";
import ProductOverview from "@/components/ui/sections/preseability-report/ProductOverview";
import Report from "@/components/ui/sections/preseability-report/Report";
import { transformSlug } from "@/utils/helpers";
import { PCRPricingPlan } from "@/interfaces";
import { useLayoutProps } from "@/providers/LayoutPropsProvider";

// const seclinks = [
//   {
//     index: 1,
//     secId: "product-overview-section",
//     label: "Product Overview",
//     isActive: false,
//   },
//   // {
//   //   index: 2,
//   //   secId: "application-section",
//   //   label: "Application",
//   //   isActive: false,
//   // },
//   // {
//   //   index: 3,
//   //   secId: "manufacturing-details-section",
//   //   label: "Manufacturing Details",
//   //   isActive: false,
//   // },
//   {
//     index: 4,
//     secId: "reports-section",
//     label: "Reports",
//     isActive: false,
//   },
//   {
//     index: 5,
//     secId: "pricing-details-section",
//     label: "Pricing Details",
//     isActive: false,
//   },
// ];

function PreseabilityProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  // const productName = slug.slice(0, 1).toUpperCase() + slug.slice(1);
  // const [productDetails, setProductDetails] = React.useState<
  //   Record<string, unknown>
  // >({});
  // const [validProduct, setValidProduct] = React.useState<boolean>(false);
  // const [loading, setLoading] = React.useState<boolean>(true);
  // const [popUpName, setPopUpName] = React.useState<string>("");
  // const [isOpen, setIsOpen] = React.useState<boolean>(false);

  // const howToOrderReportRef = React.useRef<HTMLElement | null>(null);

  // function handleHowToOrderReport() {
  //   if (howToOrderReportRef.current) {
  //     howToOrderReportRef.current.scrollIntoView({
  //       behavior: "smooth", // Smooth scrolling
  //       block: "start", // Align to the top of the section
  //     });
  //   }
  // }

  // function handlePopUpOpen(popUpName: string) {
  //   if (popUpName === "") {
  //     setIsOpen(false);
  //     return;
  //   }
  //   setPopUpName(popUpName);
  //   setIsOpen(true);
  // }

  const { productDetails } =
    useLayoutProps<Record<string, Record<string, unknown>>>();

  const productName = (productDetails.name as string) || transformSlug(slug);

  return (
    <>
      {/* {popUpName && (
        <RenderPopUp
          popUpName={popUpName}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          apiEndPoint="pcrproduct"
          productId={productDetails.id as string}
        />
      )}
      <PreseabilityReportBanner
        h1Text={`${productName} ${productDetails.titleSuffix || ""}` as string}
        productName={productName}
      /> */}
      {/* <ExtLinks
        handleHowToOrderReport={handleHowToOrderReport}
        handlePopUpOpen={handlePopUpOpen}
        requestSampleLink={`${slug}/request-sample`}
      /> */}
      {/* <SectionLinks seclinks={seclinks} /> */}
      <ProductOverview
        productId={productDetails.id as string}
        productName={productName}
        overview={productDetails.productOverview as string}
        pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
        altText={
          `${productName} ${productDetails.titleSuffix || "Production Cost Reports"}` as string
        }
      />
      <ProductDetails
        productName={productName}
        reportDetails={productDetails.reportDetails as string | TrustedHTML}
      />
      {/* <Application /> */}
      {/* <ManufacturingDetails productName={productName} /> */}
      <Report
        productName={productName}
        reportList={productDetails.reportList as Record<string, unknown>[]}
        faqs={productDetails.keyQuestions as string | TrustedHTML}
      />
      {/* <PricingDetails
        productId={productDetails.id as string}
        pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
        dynamicFeatures={!!productDetails.pricingDetails}
      />
      <OrderReport ref={howToOrderReportRef as React.Ref<HTMLDivElement>} /> */}
    </>
  );
}

export default PreseabilityProductDetail;
