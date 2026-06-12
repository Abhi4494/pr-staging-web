import { cn } from "@/utils/helpers";
import Image from "next/image";
import PCRPricingCard from "./PCRPricingCard";
import { PCRPricingPlan } from "@/interfaces";
// "Latest Developments" card (2026-06-01): ported from /resource-center/[slug]
// per user ask. Now LIVE — the route SSR-fetches the first page
// (owner_type="pcr-product", limit 4) and threads it in as `latestNews` (via
// LayoutPropsProvider → page.tsx → here), so the card renders its rows at first
// paint (no fetch-on-mount → no CLS) directly ABOVE the pricing card.
// Empty/error → the card self-hides.
import LatestDevelopmentsRD from "../../common/LatestDevelopmentsRD";
import type { LatestDevelopmentItem } from "../../common/LatestDevelopmentsView";
// Localized PCR-product chrome (2026-06-10). API `static_words` map, threaded
// from the localized page.tsx ONLY. Drives the PCRPricingCard labels + the
// "Latest Developments" card labels below. undefined on EN → English literals
// (byte-identical). The "Product Overview" heading now localizes too (2026-06-11
// — `product_overview` key added); the "Production Cost Report" caption now
// localizes too (2026-06-12 — `production_cost_report` key added).
import type { PCRStaticWords } from "@/lib/pcr/lang";
// import { CreditCard, DollarSign } from "lucide-react";

type props = {
  productName: string;
  productId: string;
  overview?: string | TrustedHTML;
  pricingDetails?: PCRPricingPlan[];
  altText?: string;
  // "Latest Developments" SSR first-page items (owner_type="pcr-product",
  // limit 4), threaded from page.tsx. [] / undefined → the card's empty-state
  // gate hides it (no shell, no CLS).
  latestNews?: LatestDevelopmentItem[];
  // Localized chrome (2026-06-10). undefined on EN → all children fall back to
  // English literals.
  staticWords?: PCRStaticWords;
};

// type Plan = {
//   id: number;
//   name: string;
//   price: number;
//   originalPrice?: number;
//   discount?: string;
//   colorFrom: string;
//   colorTo: string;
// };

// const plans: Plan[] = [
//   {
//     id: 1,
//     name: "Basic",
//     price: 2699,
//     colorFrom: "from-purple-500",
//     colorTo: "to-indigo-600",
//   },
//   {
//     id: 2,
//     name: "Premium",
//     price: 2699,
//     originalPrice: 2899,
//     discount: "15% OFF",
//     colorFrom: "from-indigo-600",
//     colorTo: "to-blue-600",
//   },
//   {
//     id: 3,
//     name: "Enterprise",
//     price: 4799,
//     originalPrice: 5999,
//     discount: "20% OFF",
//     colorFrom: "from-red-500",
//     colorTo: "to-blue-500",
//   },
// ];

// const paymentMethods = [
//   { name: "Mastercard", src: "/mastercard.svg" },
//   { name: "Wire", src: "/wire.svg" },
//   { name: "VISA", src: "/visa.svg" },
//   { name: "Stripe", src: "/stripe.svg" },
// ];

function ProductOverview({
  productId,
  productName,
  overview,
  pricingDetails,
  altText = "Graphs and statistics sheets on table",
  latestNews,
  staticWords,
}: props) {
  function OverView() {
    return (
      <div
        className={`pcr-product-overview leading-8 text-justify ${cn("h2", ["text-purple-2 stn-h2 bg-gray-4"])}`}
        dangerouslySetInnerHTML={{ __html: overview ?? "" }}
      />
    );
  }

  // const pricingToPlansType = pricingDetails?.map((item) => ({
  //   id: item.LicenseId,
  //   name: item.Name,
  //   price: item.ClusterPrice,
  //   oldPrice: item.StrikePrice,
  //   discount: item.DiscountPercent,
  // }));

  // const modifiedPlans = plans.map((plan) => {
  //   const pricingInfo = pricingToPlansType?.find(
  //     (p) => String(p.name).toLowerCase() === plan.name.toLowerCase()
  //   );
  //   return pricingInfo
  //     ? {
  //         ...plan,
  //         price: pricingInfo.price,
  //         originalPrice: Number(pricingInfo.oldPrice)
  //           ? `$${pricingInfo.oldPrice}`
  //           : undefined,
  //         discount: Number(pricingInfo.discount)
  //           ? `${pricingInfo.discount} OFF`
  //           : undefined,
  //       }
  //     : plan;
  // });

  return (
    <>
      <section
        id="product-overview-section"
        className="relative po-section scroll-m-[140px]"
      >
        <div className="po-container relative">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
              <div className="space-y-4">
                <div className="bg-gray-4 stn-pad-x py-4 leading-12">
                  <h2 className="stn-h2 font-normal! text-purple-2">
                    {/* Localized heading (2026-06-11); undefined on EN →
                        "Product Overview" English literal (byte-identical). */}
                    {staticWords?.product_overview || "Product Overview"}
                  </h2>
                </div>
                {/* <div className="stn-pad-x text-md text-black-1">
                  <p className="font-medium capitalize">
                    {productName} Production Cost Reports
                  </p>
                </div> */}
                <div className="stn-pad-x text-black-2" style={{paddingRight: "0px"}}>
                  {/* <p className="leading-8">
                    The report provides a detailed analysis essential for
                    establishing a 1,1-Difluoroethane manufacturing plant. It
                    encompasses all critical aspects necessary for
                    1,1-Difluoroethane production, including the cost of
                    1,1-Difluoroethane production, 1,1-Difluoroethane plant
                    cost, 1,1-Difluoroethane production costs, and the overall
                    1,1-Difluoroethane manufacturing plant cost. Additionally,
                    the study covers specific expenditures associated with
                    setting up and operating a 1,1-Difluoroethane production
                    plant. These encompass manufacturing processes, raw material
                    requirements, utility requirements, infrastructure needs,
                    machinery and technology requirements, manpower
                    requirements, packaging requirements, transportation
                    requirements, and more.
                  </p> */}
                  <OverView />
                </div>
              </div>
              <div className="lg:pl-[36px] lg:pr-0! stn-pad-x bg-white h-full">
                <div className="space-y-4 pt-4 border border-gray-4 h-full flex flex-col">
                  <div className="text-md text-black-1">
                    <p className="pl-4 font-medium">
                      {/* Localized caption (2026-06-12); undefined on EN →
                          "Production Cost Report" English literal. */}
                      {productName} {staticWords?.production_cost_report || "Production Cost Report"}
                    </p>
                  </div>
                  <div className="text-black-2 flex-1">
                    <Image
                      src="/production-cost-report-store/overview-report-image.webp"
                      width={800}
                      height={500}
                      alt={altText}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 xl:col-span-3 lg:mx-4 tab-lg:px-[36px] tab-sm:px-4 mt-0 ">
              {/* "Latest Developments" card (2026-06-01) — ABOVE the pricing
                  card (user spec). SSR first-page items → no CLS on the sticky
                  pricing card below. Gate the WHOLE wrapper on data so the
                  `mb-6` div + its 24px margin disappear when there's no news —
                  otherwise the empty wrapper leaves an orphan-margin gap above
                  the pricing card ("no component" must mean "no space"). */}
              {latestNews && latestNews.length > 0 && (
                <div className="mb-6">
                  <LatestDevelopmentsRD
                    ownerType="pcr-product"
                    items={latestNews}
                    productId={productId}
                    productName={productName}
                    // Localized labels (2026-06-10); undefined → English.
                    latestDevelopmentsLabel={staticWords?.latest_developments}
                    readMoreLabel={staticWords?.read_more}
                    newsUpdatesLabel={
                      staticWords?.news_regulation_operational_updates
                    }
                  />
                </div>
              )}
              <PCRPricingCard
                productId={productId}
                pricingDetails={pricingDetails}
                displayPayementMethods={true}
                staticWords={staticWords}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductOverview;

{
  /* <div className="lg:w-fit lg:mx-auto rounded-lg space-y-3 lg:sticky top-[140px]">
<div className=" bg-gray-4 rounded-lg">
  <div className="pricing-side-card-header rounded-t-lg p-4 mb-1">
    <p className="text-center text-lg text-white">
      Choose What&apos;s Right for You
    </p>
  </div>

  <div className="lg:space-y-2 p-2 tab-lg:flex tab-sm:flex-col gap-2">
    {modifiedPlans.map((plan) => (
      <div
        key={plan.name}
        className={`rounded-lg flex-1 text-white pricing-side-card-${plan.id} relative`}
      >
        <div className="p-4">
          <div className="mb-2 font-light">{plan.name}</div>
          <div className="flex items-baseline space-x-2">
            {plan.originalPrice && (
              <span className="line-through text-sm text-gray-5">
                {plan.originalPrice}
              </span>
            )}
            <span className="font-medium">${plan.price}</span>
            <span className="text-sm text-gray-5">
              Per month
            </span>
          </div>
        </div>
        {plan.discount && (
          <span className="absolute top-2 right-2 bg-white/20 text-xs text-white px-2 py-0.5 rounded">
            {plan.discount}
          </span>
        )}
        <div className="pricing-side-card-footer  rounded-b-lg">
          <button className=" w-full text-white py-2 rounded transition">
            Buy Now
          </button>
        </div>
      </div>
    ))}
  </div>
  <a
    href="#pricing-details-section"
    className="block text-center text-blue-1 mt-1 cursor-pointer pb-2"
  >
    View Full Comparison
  </a>
</div>

<div className="bg-gray-4 rounded-lg p-2">
  <div className="">
    <p className="text-center font-medium text-black-1 mb-2">
      Pay Via
    </p>
    <div className="grid grid-cols-2 tab-lg:grid-cols-4 tab-sm:grid-cols-2 gap-2">
      {paymentMethods.map((method) => (
        <div
          key={method.name}
          className="p-3 rounded flex justify-center items-center h-[65px] bg-white"
        >
          {method.src ? (
            <Image
              src={method.src}
              width={500}
              height={500}
              alt={method.name}
              className={`w-18 h-full `}
            />
          ) : (
            <span className="text-sm font-medium text-blue-700">
              {method.name}
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
</div>
</div> */
}
