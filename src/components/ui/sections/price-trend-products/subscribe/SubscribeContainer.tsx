"use client";

import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";
import SubscribeBanner from "./SubscribeBanner";
import SubscribeForm from "./SubscribeForm";
import SubscribeBenefits from "./SubscribeBenefits";
import useAuth from "@/hooks/useAuth";
import { SeoMetaDeta } from "@/types";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";
import type { PriceTrendsStaticWords } from "@/lib/price-trends/lang";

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
  // Translated static words for this sub-page, straight off the localized
  // `product/price-trend` response (`data.static_words`). Threaded through the
  // props context below so SubscribeForm + SubscribeBenefits can read it via
  // `usePriceTrendSubscribe()` without extra prop drilling.
  //
  // OPTIONAL BY DESIGN: the EN route does not pass it, so every consumer keeps
  // its existing hardcoded English string as the `||` fallback and the English
  // page renders exactly as it did before this change (2026-08-19).
  staticWords?: PriceTrendsStaticWords;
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
      {/* ORIGINAL (hardcoded EN, pre-2026-08-19):
          <PriceTrendSubscribeProvider {...props} breadcrumb={"Request Form"}>
          Now translated via `request_form` when the localized route supplies
          it (live on the API — ES returns "Formulario de Solicitud"). The EN
          route passes no staticWords, so it keeps the literal below. */}
      <PriceTrendSubscribeProvider
        {...props}
        breadcrumb={props.staticWords?.request_form || "Request Form"}
      >
        <div className="bg-gray-1 space-y-[30px]">
        <SubscribeBanner isUserLoggedIn={isUserLoggedIn} />
        <SubscribeForm isUserLoggedIn={isUserLoggedIn} />
        {/* staticWords passed EXPLICITLY (not read from the provider above):
            SubscribeBenefits is shared with /priceindex/subscription, which
            renders it under a different provider — see the note on its Props. */}
        <SubscribeBenefits staticWords={props.staticWords} />
        </div>
      </PriceTrendSubscribeProvider>
    </>
  );
}

export default SubscribeContainer;
