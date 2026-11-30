"use client";

import Icon from "@/components/svgs";
import Image from "next/image";
import React, { useState } from "react";
// import { cardData, features } from "./ConstantsVariables";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { CommonPricingPlan, PlanRule, SubFeature } from "@/interfaces";
import Btn from "../../common/Btn";
// Static-words wiring (2026-05-26): translate the two visible English
// strings on this section (Compare-&-Choose heading and the per-card
// BUY NOW CTA) via the API's `static_words` object surfaced on
// ReportDetails context. EN tree has no provider → context undefined →
// falls back to the hardcoded English literals via `||`.
import { ReportDetails } from "./MCRReportsContainerPage";

type Props = {
  className?: string;
  // pricingDetails?: Record<string, string | number | unknown>[];
  pricingDetails?: CommonPricingPlan[];
  dynamicFeatures?: boolean;
  ref?: React.Ref<HTMLDivElement | null>;
  reportid: string;
};

// type PlanFeatures = {
//   AddOnCategoryTitle: string;
//   addon_subcategories: unknown[];
// };

type PlanFeaturesV2 = PlanRule[];

type FeaturesProps = {
  openIndex: number | null;
  setOpenIndex: React.Dispatch<React.SetStateAction<number | null>>;
  card: Record<string, unknown>;
};

// Function to check if a subfeature has children or subfeatures
const hasSubFeatures = (subfeature: SubFeature) => {
  return (
    subfeature.mrr_key_sub_childfeatures &&
    subfeature.mrr_key_sub_childfeatures.length > 0
  );
};

function SubFeatures({ subFeatures }: { subFeatures: SubFeature[] }) {
  return (
    <ul>
      {subFeatures.map((subFeature, index: number) => {
        const { title, is_assigned, mrr_key_sub_childfeatures } = subFeature;
        return (
          <li key={index} className={`mb-1 flex items-center gap-2 ml-4`}>
            {/* <span className="w-1 h-1 bg-black-1"></span> */}
            <span className={`flex-1 ${!is_assigned && "text-trend-down"}`}>
              {title}
            </span>
            {hasSubFeatures(subFeature) && (
              <SubFeatures subFeatures={mrr_key_sub_childfeatures || []} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

function FeaturesV2({ card, openIndex, setOpenIndex }: FeaturesProps) {
  // const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <ul className="space-y-2 px-4 py-4 xl:p-6 xl:w-full">
      {(card.planFeatures as PlanFeaturesV2).map((feature, idx) => {
        const {
          title: label,
          mrr_key_subfeatures: description,
          is_assigned,
        } = feature;
        const isIncluded = is_assigned;
        const hasChildItems = description.length > 0;

        return (
          <li
            key={idx}
            className={`pb-2 ${hasChildItems ? "cursor-pointer" : ""}`}
            onClick={() =>
              setOpenIndex(openIndex === idx && hasChildItems ? null : idx)
            }
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 xl:gap-6">
                {isIncluded ? (
                  <Icon
                    name="tick"
                    className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-green-1 rounded-full"
                  />
                ) : (
                  <Icon
                    name="cross"
                    className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-trend-down rounded-full"
                  />
                )}
                <span className="text-blue-1">{label}</span>
              </div>
              <span className="text-gray-500 lg:text-xl flex self-start">
                {/* {openIndex === idx ? "-" : "+"} */}
                {hasChildItems && (
                  <Icon
                    name="circularChevronDown"
                    className={`transition-all scale-[0.8] ${
                      openIndex === idx ? "rotate-180" : "rotate-0"
                    }`}
                  />
                )}
              </span>
            </div>

            {/* Shared Accordion Body */}
            {openIndex === idx && hasChildItems && (
              <div className="mt-2 text-sm text-black-2">
                <ul>
                  {Array.isArray(description) ? (
                    (description as SubFeature[]).map(
                      (desc, descIdx: number) => (
                        <li
                          key={descIdx}
                          className="mb-1 flex flex-col gap-2 ml-5 lg:ml-10"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-1 h-1 bg-black-1"></span>
                            <span
                              className={`flex-1 ${
                                !desc.is_assigned && "text-trend-down"
                              }`}
                            >
                              {desc.title}
                            </span>
                          </div>
                          <SubFeatures
                            subFeatures={desc.mrr_key_sub_childfeatures || []}
                          />
                        </li>
                      )
                    )
                  ) : (
                    <li>{`Details about ${label}... (coming soon)`}</li>
                  )}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function MCRReportPricingDetails({
  className,
  pricingDetails,
  dynamicFeatures = true,
  ref = null,
  reportid,
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Static-words wiring (2026-05-26) — see import-block comment for context.
  // `||` (not `??`) so an empty-string API value also falls through to
  // the EN literal: missing translation = render English, not blank.
  const context = React.useContext(ReportDetails);
  const staticWords = context?.staticWords;
  // OLD (preserved per memory rule "never delete old code"):
  //   const compareHeadingLabel =
  //     staticWords?.compare_choose_report ??
  //     "Compare & Choose the Right Report Version for You";
  //   const buyNowLabel = staticWords?.buy_now ?? "BUY NOW";
  const compareHeadingLabel =
    staticWords?.compare_choose_report ||
    "Compare & Choose the Right Report Version for You";
  // Same `buy_now` key as the side-card on MCRPricingCard.tsx. Fallback
  // keeps the existing ALL-CAPS treatment for EN; translated values come
  // through as title-case (matches the side-card render) — visual
  // mismatch between caps and title-case is acceptable trade-off vs
  // shipping an untranslated string.
  const buyNowLabel = staticWords?.buy_now || "BUY NOW";
  // Discount suffix word (2026-06-02): appended after the DYNAMIC percentage in
  // each plan card's discount badge (`${card.discount}% ${offLabel}`). EN tree
  // → "OFF"; localized tree → API `off` (e.g. ES "DE DESCUENTO"). Same key the
  // side-card (MCRPricingCard) uses.
  const offLabel = staticWords?.off || "OFF";

  const isPricingDataValid = isArrayValidAndNotEmpty(pricingDetails);

  const pricingToCardsType = isPricingDataValid
    ? pricingDetails.map((item) => ({
        id: item.LicenseId,
        lid: item.LicenseId,
        cid: item.ClusterId,
        name: item.Name,
        price: item.ClusterPrice,
        oldPrice: item.StrikePrice,
        discount: item.DiscountPercent,
        // planFeatures: item.plan_roule,
        planFeatures: item.plan_rule,
      }))
    : [];

  const modifiedCardDataV2 = isPricingDataValid
    ? pricingToCardsType.map((card) => {
        return {
          ...card,
          badge: card.name.toLowerCase() === "premium" ? "Most Popular" : "",
        };
      })
    : [];

  return (
    <>
      <section
        ref={ref}
        id="pricing-details-section"
        className={`pricing-details-section scroll-m-[140px] ${className}`}
      >
        <div className="pricing-container">
          <div className="bg-white stn-pad-x">
            {/* OLD (preserved per memory rule "never delete old code"):
                  <h2 className="stn-h2 font-normal! text-purple-1 text-center mb-10">
                    Compare & Choose the Right Report Version for You
                  </h2>
                Heading demoted from <h2> to <p.font-heading> on 2026-05-27
                as part of the cross-page non-H1 retune. Text now driven
                by staticWords?.compare_choose_report (MCR localized tree);
                EN falls back to the original literal via the `||` chain
                in the variable definition. */}
            <p className="stn-h2 font-normal! text-purple-1 text-center mb-10 font-heading">
              {compareHeadingLabel}
            </p>

            {/* Payment Methods */}
            <div className="flex justify-center gap-2 mt-10 mb-4 md:mb-15">
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/mastercard.svg"
                  width={600}
                  height={600}
                  alt="MasterCard"
                  className="w-12"
                />
              </span>
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/wire.svg"
                  width={600}
                  height={600}
                  alt="wire"
                  className="w-12"
                />
              </span>
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/visa.svg"
                  width={600}
                  height={600}
                  alt="Visa"
                  className="w-12"
                />
              </span>
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/stripe.svg"
                  width={600}
                  height={600}
                  alt="stripe"
                  className="w-12"
                />
              </span>
            </div>

            <div className="grid lg:grid-cols-3 gap-4 md:gap-8 lg:gap-6 mob-md:gap-6 lg:max-w-6xl md:max-w-[39rem] md:mx-auto">
              {isPricingDataValid &&
                modifiedCardDataV2.map((card, i: number) => (
                  <div
                    key={i}
                    className={`relative rounded-xl bg-gray-1 ${
                      card.name.toLowerCase() === "premium"
                        ? "border border-black-i shadow-prem"
                        : "bg-gray-1"
                    }`}
                  >
                    <div
                      className={`p-4 xl:p-6 pt-10 rounded-t-xl ${
                        card.name.toLowerCase() === "premium"
                          ? "prem-card-header text-white"
                          : "text-neutral-800"
                      }`}
                    >
                      {card.badge && (
                        <div className="absolute -top-3 md:-top-6 left-4 bg-yellow-1 text-black-1 p-1.5 xl:px-3 xl:py-2 rounded-lg">
                          {card.badge}
                        </div>
                      )}
                      {card.discount && (
                        <div
                          className={`absolute top-2 right-2 bg-trend-down text-white text-sm px-2 xl:px-4 py-2 rounded-lg ${
                            Number(card.discount) === 0 ? "hidden" : ""
                          }`}
                        >
                          {/* OLD (preserved per memory rule): {card.discount}% OFF
                              "OFF" now driven by offLabel (API `off` localized,
                              else "OFF"). */}
                          {card.discount}% {offLabel}
                        </div>
                      )}
                      {/* <h3 className="text-left text-2xl font-semibold mb-4">
                        {card.name}
                      </h3> */}
                      <p className="text-left text-2xl font-semibold mb-4 font-heading">
                        {card.name}
                      </p>
                      <div className="flex gap-4 md:mb-4 xl:mb-6">
                        {card.oldPrice && (
                          <p
                            className={`text-trend-down text-left text-lg lg:text-2xl line-through ${
                              Number(card.oldPrice) === 0 ? "hidden" : ""
                            }`}
                          >
                            ${card.oldPrice}
                          </p>
                        )}
                        <p className="text-left text-2xl lg:text-3xl font-semibold">
                          ${card.price}
                        </p>
                      </div>
                      <Btn
                        href={{
                          pathname: "/purchase/buymrrreport",
                          query: { reportid, licenseid: card.lid },
                        }}
                        pressScale={0.97}
                        className={`block text-center w-full ${
                          true ? "mt-4" : ""
                        } px-4 py-2 rounded-xl border hover:bg-purple-1 hover:text-white transition-colors bg-white text-purple-1 ${
                          card.name.toLowerCase() === "premium"
                            ? "shadow-prem-btn"
                            : "border-purple-1"
                        } ${
                          reportid === "" || card.lid === ""
                            ? "pointer-events-none opacity-55 cursor-not-allowed"
                            : ""
                        }`}
                      >
                        {/* OLD (preserved per memory rule "never delete old code"):
                              BUY NOW
                            Now driven by staticWords?.buy_now (same key as the
                            side-card on MCRPricingCard.tsx). */}
                        {buyNowLabel}
                      </Btn>
                    </div>

                    {dynamicFeatures && (
                      <FeaturesV2
                        card={card}
                        openIndex={openIndex}
                        setOpenIndex={setOpenIndex}
                      />
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// {!dynamicFeatures && (
//   <ul className="space-y-2 px-4 py-4 xl:p-6 xl:w-full">
//     {features.map((feature, idx) => (
//       <li
//         key={idx}
//         className="pb-2 cursor-pointer"
//         onClick={() =>
//           setOpenIndex(openIndex === idx ? null : idx)
//         }
//       >
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2 xl:gap-6">
//             {card.features[idx].isIncluded ? (
//               <Icon
//                 name="tick"
//                 className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-green-1 rounded-full"
//               />
//             ) : (
//               <Icon
//                 name="cross"
//                 className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-trend-down rounded-full"
//               />
//             )}
//             <span className="text-blue-1">{feature}</span>
//           </div>
//           <span className="text-gray-500 lg:text-xl flex self-start">
//             {/* {openIndex === idx ? "-" : "+"} */}
//             <Icon
//               name="circularChevronDown"
//               className={`transition-all scale-[0.8] ${
//                 openIndex === idx ? "rotate-180" : "rotate-0"
//               }`}
//             />
//           </span>
//         </div>

//         {/* Shared Accordion Body */}
//         {openIndex === idx && (
//           <div className="mt-2 text-sm text-black-2">
//             <ul>
//               {Array.isArray(
//                 card.features[idx]?.description
//               ) ? (
//                 card.features[idx].description.map(
//                   (desc, descIdx) => (
//                     <li
//                       key={descIdx}
//                       className="mb-1 flex items-center gap-2 ml-5 lg:ml-10"
//                     >
//                       <span className="w-1 h-1 bg-black-1"></span>
//                       <span className="flex-1">{desc}</span>
//                     </li>
//                   )
//                 )
//               ) : (
//                 <li>{`Details about ${feature}... (coming soon)`}</li>
//               )}
//             </ul>
//           </div>
//         )}
//       </li>
//     ))}
//   </ul>
// )}

{
  /* {false && (
  <p
    className={`text-left text-sm mb-4 ${
      card.name === "Premium"
        ? "text-white"
        : "text-black-1"
    } ${
      card.expires
        ? "opacity-100"
        : "opacity-0 hidden lg:block"
    }`}
  >
    Offer Expires on: {card.expires}
  </p>
)} */
}

// const modifiedCardData = cardData.map((card) => {
//   const pricingInfo = pricingToCardsType?.find(
//     (c) => String(c.name).toLowerCase() === card.name.toLowerCase()
//   );
//   return pricingInfo
//     ? {
//         ...card,
//         price: `$${pricingInfo.price}`,
//         oldPrice: Number(pricingInfo.oldPrice)
//           ? `$${pricingInfo.oldPrice}`
//           : undefined,
//         discount: Number(pricingInfo.discount)
//           ? `${pricingInfo.discount} OFF`
//           : undefined,
//         planFeatures: pricingInfo.planFeatures,
//       }
//     : card;
// });
