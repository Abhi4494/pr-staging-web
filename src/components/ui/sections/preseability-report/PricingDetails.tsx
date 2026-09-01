"use client";

import Icon from "@/components/svgs";
import type { PCRStaticWords } from "@/lib/pcr/lang";
import { PCRPlanRule, PCRPricingPlan, PCRSubFeature } from "@/interfaces";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import Image from "next/image";
import Btn from "../../common/Btn";
import React, { useState } from "react";

type Props = {
  className?: string;
  pricingDetails?: PCRPricingPlan[];
  dynamicFeatures?: boolean;
  ref?: React.Ref<HTMLDivElement | null>;
  reportId?: string;
  productId?: string;
  staticWords?: PCRStaticWords;
};

// type PlanFeatures = {
//   AddOnCategoryID: number;
//   AddOnCategoryTitle: string;
//   addon_subcategories: unknown[];
//   isTrue: boolean;
// };

type PlanFeaturesV2 = PCRPlanRule[];

type FeaturesProps = {
  openIndex: number | null;
  setOpenIndex: React.Dispatch<React.SetStateAction<number | null>>;
  card: Record<string, unknown>;
};

// Function to check if a subfeature has children or subfeatures
const hasSubFeatures = (subfeature: PCRSubFeature) => {
  return (
    subfeature.pcr_key_sub_childfeatures &&
    subfeature.pcr_key_sub_childfeatures.length > 0
  );
};

function SubFeatures({ subFeatures }: { subFeatures: PCRSubFeature[] }) {
  return (
    <ul>
      {subFeatures.map((subFeature, index: number) => {
        const {
          Title: title,
          is_assigned,
          pcr_key_sub_childfeatures,
        } = subFeature;
        return (
          <li key={index} className={`mb-1 flex items-center gap-2 ml-4`}>
            {/* <span className="w-1 h-1 bg-black-1"></span> */}
            <span className={`flex-1 ${!is_assigned && "text-trend-down"}`}>
              {title}
            </span>
            {hasSubFeatures(subFeature) && (
              <SubFeatures subFeatures={pcr_key_sub_childfeatures || []} />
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
          AddOnCategoryTitle: label,
          addon_subcategories: description,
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
                    (description as PCRSubFeature[]).map(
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
                              {desc.Title}
                            </span>
                          </div>
                          <SubFeatures
                            subFeatures={desc.pcr_key_sub_childfeatures || []}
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

export default function PricingDetails({
  className,
  pricingDetails,
  dynamicFeatures = true,
  reportId = "",
  productId = "",
  staticWords,
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const isPricingDataValid = isArrayValidAndNotEmpty(pricingDetails);

  const pricingToCardsType = pricingDetails?.map((item) => ({
    id: item.LicenseId,
    lid: item.LicenseId,
    cid: item.ClusterId,
    name: item.Name,
    price: item.ClusterPrice,
    oldPrice: item.StrikePrice,
    discount: item.DiscountPercent,
    planFeatures: item.plan_rule,
  }));

  const modifiedCardDataV2 = isPricingDataValid
    ? pricingToCardsType?.map((card) => {
        return {
          ...card,
          badge: card.name.toLowerCase() === "premium" ? "Most Popular" : "",
        };
      })
    : [];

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

  return (
    <>
      <section
        id="pricing-details-section"
        className={`pricing-details-section scroll-m-[140px] ${className}`}
      >
        <div className="pricing-container">
          <div className="bg-white stn-pad-x">
            {/* <h2 className="stn-h2 font-normal! text-purple-1 text-center mb-10">
              Compare & Choose the Right Report Version for You
            </h2> */}
            <p className="stn-h2 font-normal! text-purple-1 text-center mb-10 font-heading">
              {staticWords?.compare_choose_report ||
                "Compare & Choose the Right Report Version for You"}
            </p>

            {/* Payment Methods */}
            {/* a11y (2026-07-13): aria-label isn't well supported on a plain
                <div> (no role) — axe "aria-prohibited-attr". role="group"
                makes this a labelled grouping of the accepted-payment logos,
                so "Pay via" is a valid accessible name for the set. Not a
                landmark, so no landmark-unique impact. */}
            <div
              className="flex justify-center gap-2 mt-10 md:mb-15"
              role="group"
              aria-label={staticWords?.pay_via || "Pay via"}
            >
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/mastercard.svg"
                  width={48}
                  height={48}
                  alt="MasterCard"
                  className="w-12"
                  loading="lazy"
                />
              </span>
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/wire.svg"
                  width={48}
                  height={48}
                  alt="wire"
                  className="w-12"
                  loading="lazy"
                />
              </span>
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/visa.svg"
                  width={48}
                  height={48}
                  alt="Visa"
                  className="w-12"
                  loading="lazy"
                />
              </span>
              <span className="bg-gray-4 p-3 w-[150px] h-[77px] flex justify-center items-center">
                <Image
                  src="/stripe.svg"
                  width={48}
                  height={48}
                  alt="stripe"
                  className="w-12"
                  loading="lazy"
                />
              </span>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 lg:gap-3 xl:gap-6 lg:max-w-6xl lg:mx-auto">
              {modifiedCardDataV2?.map((card, i) => (
                <div
                  key={i}
                  className={`relative rounded-xl bg-gray-1 ${
                    card.name === "Premium"
                      ? "border border-black-i shadow-prem"
                      : "bg-gray-1"
                  }`}
                >
                  <div
                    className={`p-4 xl:p-6 pt-10 rounded-t-xl ${
                      card.name === "Premium"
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
                        className={`absolute top-2 right-2 bg-trend-down text-white text-sm px-2 xl:px-4 py-2 rounded-lg  ${
                          Number(card.discount) === 0 ? "hidden" : ""
                        }`}
                      >
                        {card.discount}% {staticWords?.off || "OFF"}
                      </div>
                    )}
                    {/* <h3 className="text-left text-2xl font-semibold mb-4">
                      {card.name}
                    </h3> */}
                    <p className="text-left text-2xl font-semibold mb-4 font-heading">
                      {card.name}
                    </p>
                    <div className="flex gap-4 mb-2 md:mb-4 xl:mb-6">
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
                        pathname: !!productId
                          ? "/purchase/BuyProduct"
                          : !!reportId
                          ? "/purchase/buypcrreport"
                          : "#",
                        query: {
                          [`${
                            !!productId
                              ? "ProductId"
                              : !!reportId
                              ? "reportid"
                              : ""
                          }`]: productId || reportId,
                          LicenseId: card.lid,
                        },
                      }}
                      pressScale={0.97}
                      className={`block text-center w-full ${
                        true ? "mt-4" : ""
                      } px-4 py-2 rounded-xl border hover:bg-purple-1 hover:text-white transition-colors bg-white text-purple-1 ${
                        card.name === "Premium"
                          ? "shadow-prem-btn"
                          : "border-purple-1"
                      } ${
                        (productId !== "" || reportId !== "") && card.lid !== ""
                          ? ""
                          : "pointer-events-none opacity-55 cursor-not-allowed"
                      }`}
                    >
                      {staticWords?.buy_now || staticWords?.click_buy_now || "BUY NOW"}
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

// {
//   <p
//     className={`hidden text-left text-sm mb-4 ${
//       card.name === "Premium"
//         ? "text-white"
//         : "text-black-1"
//     } ${card.expires ? "opacity-100" : "opacity-0"}`}
//   >
//     Offer Expires on: {card.expires}
//   </p>
// }

// {<div className=" grid lg:grid-cols-3 gap-2 gap-6 lg:gap-3 xl:gap-6 lg:max-w-6xl lg:mx-auto">
// {modifiedCardData.map((card, i) => (
//   <div
//     key={i}
//     className={`relative rounded-xl bg-gray-1 ${
//       card.name === "Premium"
//         ? "border border-black-i shadow-prem"
//         : "bg-gray-1"
//     }`}
//   >
//     <div
//       className={`p-4 xl:p-6 pt-10 rounded-t-xl ${
//         card.name === "Premium"
//           ? "prem-card-header text-white"
//           : "text-neutral-800"
//       }`}
//     >
//       {card.badge && (
//         <div className="absolute -top-3 md:-top-6 left-4 bg-yellow-1 text-black-1 p-1.5 xl:px-3 xl:py-2 rounded-lg">
//           {card.badge}
//         </div>
//       )}
//       {card.discount && (
//         <div className="absolute top-2 right-2 bg-trend-down text-white text-sm px-2 xl:px-4 py-2 rounded-lg">
//           {card.discount}
//         </div>
//       )}
//       <h3 className="text-left text-2xl font-semibold mb-4">
//         {card.name}
//       </h3>
//       <div className="flex gap-4 mb-2 md:mb-4 xl:mb-6">
//         {card.oldPrice && (
//           <p className="text-trend-down text-left text-lg lg:text-2xl line-through">
//             {card.oldPrice}
//           </p>
//         )}
//         <p className="text-left text-2xl lg:text-3xl font-semibold">
//           {card.price}
//         </p>
//       </div>
//       {
//         <p
//           className={`hidden text-left text-sm mb-4 ${
//             card.name === "Premium"
//               ? "text-white"
//               : "text-black-1"
//           } ${card.expires ? "opacity-100" : "opacity-0"}`}
//         >
//           Offer Expires on: {card.expires}
//         </p>
//       }
//       <button
//         className={`block w-full px-4 py-2 rounded-xl border hover:bg-purple-1 hover:text-white transition-colors bg-white text-purple-1 ${
//           card.name === "Premium"
//             ? "shadow-prem-btn"
//             : "border-purple-1"
//         }`}
//       >
//         BUY NOW
//       </button>
//     </div>

//     {dynamicFeatures && (
//       <Features
//         card={card}
//         openIndex={openIndex}
//         setOpenIndex={setOpenIndex}
//       />
//     )}

//     {!dynamicFeatures && (
//       <ul className="space-y-2 px-4 py-4 xl:p-6 xl:w-full">
//         {features.map((feature, idx) => (
//           <li
//             key={idx}
//             className="pb-2 cursor-pointer"
//             onClick={() =>
//               setOpenIndex(openIndex === idx ? null : idx)
//             }
//           >
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-2 xl:gap-6">
//                 {card.features[idx].isIncluded ? (
//                   <Icon
//                     name="tick"
//                     className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-green-1 rounded-full"
//                   />
//                 ) : (
//                   <Icon
//                     name="cross"
//                     className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-trend-down rounded-full"
//                   />
//                 )}
//                 <span className="text-blue-1">{feature}</span>
//               </div>
//               <span className="text-gray-500 lg:text-xl flex self-start">
//                 {/* {openIndex === idx ? "-" : "+"} */}
//                 <Icon
//                   name="circularChevronDown"
//                   className={`transition-all scale-[0.8] ${
//                     openIndex === idx ? "rotate-180" : "rotate-0"
//                   }`}
//                 />
//               </span>
//             </div>

//             {/* Shared Accordion Body */}
//             {openIndex === idx && (
//               <div className="mt-2 text-sm text-black-2">
//                 <ul>
//                   {Array.isArray(
//                     card.features[idx]?.description
//                   ) ? (
//                     card.features[idx].description.map(
//                       (desc, descIdx) => (
//                         <li
//                           key={descIdx}
//                           className="mb-1 flex items-center gap-2 ml-5 lg:ml-10"
//                         >
//                           <span className="w-1 h-1 bg-black-1"></span>
//                           <span className="flex-1">{desc}</span>
//                         </li>
//                       )
//                     )
//                   ) : (
//                     <li>{`Details about ${feature}... (coming soon)`}</li>
//                   )}
//                 </ul>
//               </div>
//             )}
//           </li>
//         ))}
//       </ul>
//     )}
//   </div>
// ))}
// </div>}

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

// const features = [
//   "Key Process Information",
//   "Capital Investment Analysis",
//   "Conversion Cost Analysis",
//   "Variable Cost Breakdown",
//   "Investment Cost Breakdown",
//   "Land and Site Cost Details",
//   "Construction Cost Details",
//   "Equipment Cost Breakdown",
//   "Dynamic Excel Cost Model",
//   "Technical Support",
//   "PDF Format",
// ];

// const cardData = [
//   {
//     id: 1,
//     name: "Basic",
//     price: "$0",
//     features: [
//       {
//         id: 1,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 2,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 3,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 4,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 5,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 6,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 7,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 8,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 9,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 10,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 11,
//         isIncluded: true,
//         description: ["Online PDF Format"],
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Premium",
//     price: "$0",
//     oldPrice: "$0",
//     badge: "Most Popular",
//     discount: "10% OFF",
//     expires: "07-09-20",
//     features: [
//       {
//         id: 1,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 2,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 3,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 4,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 5,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 6,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 7,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 8,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 9,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 10,
//         isIncluded: false,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 11,
//         isIncluded: true,
//         description: ["Online PDF Format"],
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Enterprise",
//     price: "$0",
//     oldPrice: "$0",
//     discount: "15% OFF",
//     expires: "04-25-20",
//     features: [
//       {
//         id: 1,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 2,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 3,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 4,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 5,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 6,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 7,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 8,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 9,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 10,
//         isIncluded: true,
//         description: [
//           "Raw Material and Product Specifications",
//           "Raw materials consumption",
//           "Process Flow Diagram",
//         ],
//       },
//       {
//         id: 11,
//         isIncluded: true,
//         description: ["Online PDF Format"],
//       },
//     ],
//   },
// ];

// function Features({ card, openIndex, setOpenIndex }: FeaturesProps) {
//   // const [openIndex, setOpenIndex] = useState<number | null>(null);
//   return (
//     <ul className="space-y-2 px-4 py-4 xl:p-6 xl:w-full">
//       {(card.planFeatures as PlanFeatures[]).map((feature, idx) => {
//         const { AddOnCategoryTitle: label, addon_subcategories: description } =
//           feature;
//         // const isIncluded = (card.planFeatures as PlanFeatures[]).some(
//         //   (c) => c.AddOnCategoryTitle === label
//         // );
//         const isIncluded = feature.isTrue;
//         const hasChildItems = description.length > 0;
//         return (
//           <li
//             key={idx}
//             className={`pb-2 ${hasChildItems ? "cursor-pointer" : ""}`}
//             onClick={() =>
//               setOpenIndex(openIndex === idx && hasChildItems ? null : idx)
//             }
//           >
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-2 xl:gap-6">
//                 {isIncluded ? (
//                   <Icon
//                     name="tick"
//                     className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-green-1 rounded-full"
//                   />
//                 ) : (
//                   <Icon
//                     name="cross"
//                     className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-trend-down rounded-full"
//                   />
//                 )}
//                 <span className="text-blue-1">{label}</span>
//               </div>
//               <span className="text-gray-500 lg:text-xl flex self-start">
//                 {/* {openIndex === idx ? "-" : "+"} */}
//                 {hasChildItems && (
//                   <Icon
//                     name="circularChevronDown"
//                     className={`transition-all scale-[0.8] ${
//                       openIndex === idx ? "rotate-180" : "rotate-0"
//                     }`}
//                   />
//                 )}
//               </span>
//             </div>

//             {/* Shared Accordion Body */}
//             {openIndex === idx && hasChildItems && (
//               <div className="mt-2 text-sm text-black-2">
//                 <ul>
//                   {Array.isArray(description) ? (
//                     (description as { Title: string }[]).map(
//                       (desc, descIdx: number) => (
//                         <li
//                           key={descIdx}
//                           className="mb-1 flex items-center gap-2 ml-5 lg:ml-10"
//                         >
//                           <span className="w-1 h-1 bg-black-1"></span>
//                           <span className="flex-1">{desc?.Title}</span>
//                         </li>
//                       )
//                     )
//                   ) : (
//                     <li>{`Details about ${label}... (coming soon)`}</li>
//                   )}
//                 </ul>
//               </div>
//             )}
//           </li>
//         );
//       })}
//     </ul>
//   );
// }
