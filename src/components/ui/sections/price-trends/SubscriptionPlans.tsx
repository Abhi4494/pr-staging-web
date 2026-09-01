import Icon from "@/components/svgs";
import {
  PriceTrendsStaticWords,
  pathForPriceTrendProduct,
} from "@/lib/price-trends/lang";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";
import Image from "next/image";
import Btn from "../../common/Btn";

const paymentIcons = [
  { src: "/price-trends/master.webp", alt: "Mastercard" },
  { src: "/price-trends/wire.webp", alt: "Wire" },
  { src: "/price-trends/visa.webp", alt: "VISA" },
  { src: "/price-trends/stripe.webp", alt: "Stripe" },
];

// const features = [
//   "Unlimited Users",
//   "Historical Monthly Price",
//   "USA, Europe, APAC Covered",
//   "Monthly Forecast",
//   "12 Months validity",
//   "News & Events",
//   "50 Products (Refer Next Page For List)",
// ];

const style = {
  borderRadius: "8px",
  background:
    "linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.00) 100%)",
};

const SubscriptionPlans = ({
  url,
  staticWords,
  langCode,
}: {
  url?: string;
  staticWords?: PriceTrendsStaticWords | null;
  // Language of the rendering route. EN (default/omitted) keeps the
  // un-prefixed pricerequest deep-link on the "Subscribe Now" CTA; a non-EN
  // code makes it resolve to /{lang}/resource-center/{url}-price-trends/
  // pricerequest. Passed from the localized detail page via the container.
  langCode?: PriceTrendsLangCode;
}) => {
  // "Subscribe Now" pricerequest deep-link. Built via the shared PT URL builder
  // so a localized route is lang-prefixed; EN stays un-prefixed (builder
  // defaults to EN, adds the "-price-trends" suffix from the bare `url`).
  // Falls back to the generic subscription path when `url` is absent.
  //
  // ORIGINAL (EN-only relative path — never carried the lang prefix):
  //   href={url ? `${url}-price-trends/pricerequest` : `priceindex/subscription`}
  const subscribeNowHref = url
    ? pathForPriceTrendProduct(url, langCode || "EN", "pricerequest")
    : "priceindex/subscription";
  const unlockFullAccessText =
    staticWords?.unlock_full_access_message ||
    "Unlock full access to Procurement Resource's price databases, interactive charts, and short-term forecasts for thousands of commodities. Elevate your sourcing decisions by comparing prices across regions, downloading historical data, and layering in analyst-backed insights, all with our flexible plans that scale as your portfolio grows.";
  const stillHaveQuestionsText =
    staticWords?.still_have_any_questions || "Still have any Questions";
  const contactUsText = staticWords?.contact_us || "Contact Us";

  const priceTrendDashboardText =
    staticWords?.price_trend_dashboard || "Price Trend Dashboard";
  const whatsIncludedText = staticWords?.whats_included || "What's Included";
  const priceTrendsDiversePortfolioText =
    staticWords?.price_trends_diverse_portfolio ||
    "Price trends across a diverse portfolio of categories and products, spanning board to niche chemicals";
  const priceTrendsCoverageText =
    staticWords?.coverage_extendable ||
    "Coverage extendable to grade-specific chemicals based on procurement requirements";
  const priceTrendsRegularTrackingText =
    staticWords?.regular_price_tracking ||
    "Regular price tracking supported by robust historical datasets";
  const priceTrendsNewsPolicyText =
    staticWords?.news_policy_updates ||
    "News, policy updates, and key market drivers impacting price movements";
  const priceTrendsShortTermText =
    staticWords?.short_term_and_long_term ||
    "Short-term and long-term price outlooks and forecasts";
  const priceTrendsSupplyDemandText =
    staticWords?.supply_demand_dynamics ||
    "Supply-demand dynamics and capacity-driven market analysis";
  const subscribeNowText = staticWords?.subscribe_now || "Subscribe Now";

  const featuresList = [
    priceTrendsDiversePortfolioText ||
      "Price trends across a diverse portfolio of categories and products, spanning board to niche chemicals",
    priceTrendsCoverageText ||
      "Coverage extendable to grade-specific chemicals based on procurement requirements",
    priceTrendsRegularTrackingText ||
      "Regular price tracking supported by robust historical datasets",
    priceTrendsNewsPolicyText ||
      "News, policy updates, and key market drivers impacting price movements",
    priceTrendsShortTermText ||
      "Short-term and long-term price outlooks and forecasts",
    priceTrendsSupplyDemandText ||
      "Supply-demand dynamics and capacity-driven market analysis",
  ];

  return (
    <section className="text-justify w-full bg-gray-1 stn-pad-x px-4 py-[25px] md:py-[50px]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between md:gap-12 gap-8 items-start">
        {/* LEFT */}
        <div className="flex-1">
          {/* <h2 className="stn-h2 text-purple-1 mb-4 hidden">Subscription Plans</h2> */}
          <p className="text-black-2 text-[15px] md:text-[18px] 2xl:text-lg leading-relaxed lg:max-w-xl mb-10">
            {unlockFullAccessText ||
              `Unlock full access to Procurement Resource's price databases,
            interactive charts, and short-term forecasts for thousands of
            commodities. Elevate your sourcing decisions by comparing prices
            across regions, downloading historical data, and layering in
            analyst-backed insights, all with our flexible plans that scale as
            your portfolio grows.`}
          </p>

          <div className="mt-10">
            <p className="text-black-1 text-lg md:text-2xl font-medium mb-6">
              {stillHaveQuestionsText || "Still have any Questions"}
            </p>
            <Btn
              href="/contact-us"
              pressScale={0.97}
              className="inline-flex items-center stn-h3 text-purple-1 font-semibold  group"
            >
              {contactUsText || "Contact Us"}
              <span className="ml-2 bg-purple-2 group-hover:bg-purple-3 text-white rounded-md p-1 transition-all duration-200 transform group-hover:translate-x-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 md:h-8 md:w-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </Btn>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 w-full lg:max-w-2xl mx-auto">
          {/* Payment Logos */}
          <div className="hidden! grid grid-cols-4 gap-2 mb-4">
            {paymentIcons.map((icon, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center  transition-all duration-200"
              >
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  width={152}
                  height={77}
                  layout="responsive"
                  // `priority` removed 2026-05-04. These payment icons are
                  // (a) below the fold and (b) inside a `hidden!` container —
                  // they're not even displayed. Each priority Image emitted
                  // a full responsive srcset preload, putting 4 useless
                  // <link rel="preload"> entries into <head> on every route
                  // that renders SubscriptionPlans (price-trends and
                  // resource-center/[slug] both do). Default lazy is correct.
                  // priority
                  className="w-auto h-auto"
                />
              </div>
            ))}
          </div>

          {/* Pricing Card */}
          <div className="price-trends-subs p-4 md:p-6 flex flex-col items-start gap-4 md:gap-6 relative overflow-hidden">
            <p className="font-medium text-lg lg:text-2xl">
              <span>{priceTrendDashboardText || "Price Trend Dashboard"} - </span>
              <span className="text-purple-1">{whatsIncludedText || `What's Included`}</span>
            </p>
            <div className="flex flex-col gap-5 p-3" style={style}>
              {featuresList.map((feature, index) => {
                return (
                  <div key={index} className="flex gap-2">
                    <Icon
                      name="tick"
                      className="w-4 h-4 lg:w-5 lg:h-5 lg:p-1 flex items-center justify-center bg-green-1 rounded-full"
                    />
                    <p>{feature}</p>
                  </div>
                );
              })}
            </div>
            <Btn
              // href={url ? `${url}/pricerequest` : `#`}
              // ORIGINAL: href={url ? `${url}-price-trends/pricerequest` : `priceindex/subscription`}
              href={subscribeNowHref}
              pressScale={0.97}
              className="bg-purple-1 block text-center hover:bg-purple-2 text-white md:w-2/3 w-full py-3 rounded-md font-medium transition"
            >
              {subscribeNowText || "Subscribe Now"}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionPlans;

// {/* Pricing Card */}
// <div className="hidden! price-trends-subs p-4 md:p-6 flex flex-col md:flex-row items-start gap-4 md:gap-6 relative overflow-hidden">
//   {/* LEFT: Pricing Info */}
//   <div className="my-auto flex-1 w-full md:min-w-[240px]">
//     <h3 className="text-neutral-800 main-inter font-semibold text-lg md:text-[22px] mb-3">
//       {/* Price Index Per Region */}
//       For Regional Coverage Plans
//     </h3>
//     <p className="hidden text-purple-1 text-xl mb-2">Starting From</p>
//     <p className="hidden font-bold stn-h3 text-purple-1 mb-3 md:mb-10">
//       $399{" "}
//       <sub className="text-black-2 text-base main-inter font-medium">
//         Onwards
//       </sub>{" "}
//     </p>

//     <Link
//       // href={url ? `${url}/pricerequest` : `#`}
//       href={
//         url
//           ? `${url}-price-trends/pricerequest`
//           : `priceindex/subscription`
//       }
//       className="bg-purple-1 block text-center hover:bg-purple-2 text-white md:w-2/3 w-full py-3 rounded-md font-medium transition"
//     >
//       Subscribe Now
//     </Link>
//   </div>

//   {/* RIGHT: Features List */}
//   <div className="bg-white rounded  p-4 w-full md:w-[300px]">
//     <ul className="space-y-3.5">
//       {features.map((feature, idx) => (
//         <li
//           key={idx}
//           className="flex items-start gap-2 text-base text-purple-3"
//         >
//           <span className="w-5 h-5 mt-0.5 block">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="16"
//               height="16"
//               viewBox="0 0 16 16"
//               fill="none"
//             >
//               <circle cx="8" cy="8" r="7" fill="#22c527" />
//               <path
//                 fillRule="evenodd"
//                 clipRule="evenodd"
//                 d="M13.1561 5.46639C13.3592 5.67974 13.3509 6.01732 13.1375 6.22041L6.97456 12.0871C6.86931 12.1873 6.72775 12.2402 6.58259 12.2336C6.43743 12.227 6.30126 12.1614 6.20555 12.0521L3.83518 9.34439C3.64116 9.12276 3.66354 8.78582 3.88517 8.5918C4.10679 8.39778 4.44374 8.42017 4.63776 8.64179L6.64186 10.9311L12.4021 5.44782C12.6154 5.24473 12.953 5.25305 13.1561 5.46639Z"
//                 fill="white"
//               />
//             </svg>
//           </span>
//           <span>{feature}</span>
//         </li>
//       ))}
//     </ul>
//   </div>
// </div>
