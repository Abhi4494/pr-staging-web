"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Children } from "@/types";
import { transformSlug } from "@/utils/helpers";
import { useLayoutProps } from "@/providers/LayoutPropsProvider";
import PreseabilityReportBanner from "./Banner";
import ExtLinks from "./ExtLinks";
import SectionLinks from "./SectionLinks";
import { PCRPricingPlan } from "@/interfaces";

// Lazy load below-the-fold components
const PricingDetails = dynamic(() => import("./PricingDetails"), {
  loading: () => (
    <div className="h-[500px] bg-gray-100 animate-pulse rounded-lg" />
  ),
});

const OrderReport = dynamic(() => import("./OrderReport"), {
  loading: () => (
    <div className="h-[300px] bg-gray-100 animate-pulse rounded-lg" />
  ),
});

// Lazy load popup - only needed when user clicks
const RenderPopUp = dynamic(() => import("../../common/popups"), {
  ssr: false,
});

interface Props {
  children: Children;
  slug: string;
}

const seclinks = [
  {
    index: 1,
    secId: "product-overview-section",
    label: "Product Overview",
    isActive: false,
  },
  // {
  //   index: 2,
  //   secId: "application-section",
  //   label: "Application",
  //   isActive: false,
  // },
  // {
  //   index: 3,
  //   secId: "manufacturing-details-section",
  //   label: "Manufacturing Details",
  //   isActive: false,
  // },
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

function PCRPageContainer(props: Props) {
  const { children, slug } = props;

  const [popUpName, setPopUpName] = React.useState<string>("");
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const howToOrderReportRef = React.useRef<HTMLElement | null>(null);

  function handleHowToOrderReport() {
    if (howToOrderReportRef.current) {
      howToOrderReportRef.current.scrollIntoView({
        behavior: "smooth", // Smooth scrolling
        block: "start", // Align to the top of the section
      });
    }
  }

  function handlePopUpOpen(popUpName: string) {
    if (popUpName === "") {
      setIsOpen(false);
      return;
    }
    setPopUpName(popUpName);
    setIsOpen(true);
  }

  const { productDetails } =
    useLayoutProps<Record<string, Record<string, unknown>>>();

  const productName = (productDetails.name as string) || transformSlug(slug);

  return (
    <>
      <>
        {popUpName && (
          <RenderPopUp
            popUpName={popUpName}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            apiEndPoint="pcrproduct"
            productId={productDetails.id as string}
          />
        )}
        <PreseabilityReportBanner
          h1Text={
            `${productName} ${productDetails.titleSuffix || ""}` as string
          }
          productName={productName}
        />
        <ExtLinks
          handleHowToOrderReport={handleHowToOrderReport}
          handlePopUpOpen={handlePopUpOpen}
          requestSampleLink={`${slug}/request-sample`}
        />
        <SectionLinks seclinks={seclinks} />
        {children}
        <PricingDetails
          productId={productDetails.id as string}
          pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
          dynamicFeatures={!!productDetails.pricingDetails}
        />
        <OrderReport ref={howToOrderReportRef as React.Ref<HTMLDivElement>} />
      </>
      {/* <div className="Pcr-container-made">{children}</div> */}
    </>
  );
}

export default PCRPageContainer;
