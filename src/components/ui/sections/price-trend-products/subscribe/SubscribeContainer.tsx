"use client";

import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";
import SubscribeBanner from "./SubscribeBanner";
import SubscribeForm from "./SubscribeForm";
import SubscribeBenefits from "./SubscribeBenefits";
import useAuth from "@/hooks/useAuth";
import { SeoMetaDeta } from "@/types";

type Props = {
  id: number;
  productName: string;
  dummyName?: string;
  slug: string;
  seoData?: SeoMetaDeta;
};

type additionalProps = {
  breadcrumb: string;
};

export const [PriceTrendSubscribeProvider, usePriceTrendSubscribe] =
  createPropsContext<Props & additionalProps>();

function SubscribeContainer(props: Props) {

  const isUserLoggedIn = useAuth();

  return (
    <>
      <PriceTrendSubscribeProvider {...props} breadcrumb={"Request Form"}>
        <div className="bg-gray-1 space-y-[30px]">
        <SubscribeBanner isUserLoggedIn={isUserLoggedIn} />
        <SubscribeForm isUserLoggedIn={isUserLoggedIn} />
        <SubscribeBenefits />
        </div>
      </PriceTrendSubscribeProvider>
    </>
  );
}

export default SubscribeContainer;
