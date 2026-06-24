"use client";

import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";
import SubscribeBanner from "./SubscribeBanner";
import SubscribeForm from "./SubscribeForm";
import SubscribeBenefits from "./SubscribeBenefits";
import useAuth from "@/hooks/useAuth";
import { SeoMetaDeta } from "@/types";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";

type Props = {
  id: number;
  productName: string;
  dummyName?: string;
  slug: string;
  seoData?: SeoMetaDeta;
  // Language of the rendering route. EN (default) keeps the un-prefixed
  // /resource-center/{slug} links; a non-EN code makes the "Read More" link +
  // breadcrumb resolve to the localized /{lang}/resource-center/{slug} path
  // instead of the English one. Passed down from the localized pricerequest
  // page; omitted by the EN page so its links stay English.
  langCode?: PriceTrendsLangCode;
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
