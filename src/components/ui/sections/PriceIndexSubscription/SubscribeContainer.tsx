"use client";

import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";
import SubscribeBenefitsCall from "./SubscribeBenefitsCall";
import SubscribeForm from "./SubscribeForm";
import SubscribeBanner from "./SubscribeBanner";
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
  return (
    <>
      <PriceIndexSubscribeProvider breadcrumb={"Request Form"}>
        <div className="bg-gray-1 space-y-[30px]">
          <SubscribeBanner />
          <SubscribeForm className="pt-8" />
          <SubscribeBenefitsCall />
        </div>
      </PriceIndexSubscribeProvider>
    </>
  );
}

export default SubscribeContainer;
