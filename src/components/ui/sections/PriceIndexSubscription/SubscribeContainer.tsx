"use client";

import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";
import SubscribeBenefitsCall from "./SubscribeBenefitsCall";
import SubscribeForm from "./SubscribeForm";
import SubscribeBanner from "./SubscribeBanner";
import { usePageH1Text } from "@/hooks/usePageH1Text";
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

  const defaultH1Text = "";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <>
      <PriceIndexSubscribeProvider breadcrumb={"Request Form"}>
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
