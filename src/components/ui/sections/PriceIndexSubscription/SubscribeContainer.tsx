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

interface ContainerProps {
  h1Text?: string;
  breadCrumb?: string;
}

function SubscribeContainer({ h1Text: propH1Text, breadCrumb: propBreadCrumb }: ContainerProps) {
  return (
    <>
      <PriceIndexSubscribeProvider breadcrumb={propBreadCrumb || "Request Form"}>
        <div className="bg-gray-1 space-y-[30px]">
          <SubscribeBanner h1Text={propH1Text || "Product"} />
          <SubscribeForm className="pt-8" />
          <SubscribeBenefitsCall />
        </div>
      </PriceIndexSubscribeProvider>
    </>
  );
}

export default SubscribeContainer;
