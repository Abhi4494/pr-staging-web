"use client";

import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";
import SubscribeBenefitsCall from "./SubscribeBenefitsCall";
import SubscribeForm from "./SubscribeForm";
import SubscribeBanner from "./SubscribeBanner";
import { useStaticPageData } from "@/hooks/useStaticPageData";
// type Props = {
//   id: number;
//   productName: string;
//   dummyName?: string;
//   slug: string;
// };

type additionalProps = {
  breadcrumb: string;
};

export const [PriceIndexSubscribeProvider, usePriceIndexSubscribe] =
  createPropsContext<additionalProps>();

function SubscribeContainer() {
  const apiBody = {
    slug: "priceindex/subscription",
  };

  const defaultH1Text = "Product";
  const defaultBreadCrumb = "Request Form";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <>
      <PriceIndexSubscribeProvider breadcrumb={breadCrumb || "Request Form"}>
        <div className="bg-gray-1 space-y-[30px]">
          <SubscribeBanner h1Text={h1Text || defaultH1Text} />
          <SubscribeForm className="pt-8" />
          <SubscribeBenefitsCall />
        </div>
      </PriceIndexSubscribeProvider>
    </>
  );
}

export default SubscribeContainer;
