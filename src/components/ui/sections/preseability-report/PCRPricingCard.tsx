// import PaymentCards from "./PaymentCards";

import { Children } from "@/types";
import PaymentCards from "../../common/PaymentCards";
import { PCRPricingPlan } from "@/interfaces";
import type { PCRStaticWords } from "@/lib/pcr/lang";
import Btn from "../../common/Btn";

type Props = {
  className?: string;
  displayPayementMethods?: boolean;
  pricingDetails?: PCRPricingPlan[];
  children?: Children;
  reportId?: string;
  productId?: string;
  staticWords?: PCRStaticWords;
};

type Plan = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  colorFrom: string;
  colorTo: string;
};
type ModifiedPlan = {
  id: number;
  name: string;
  lId?: string;
  cId?: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  colorFrom: string;
  colorTo: string;
};

const plans: Plan[] = [
  {
    id: 1,
    name: "Basic",
    price: 2699,
    colorFrom: "from-purple-500",
    colorTo: "to-indigo-600",
  },
  {
    id: 2,
    name: "Premium",
    price: 2699,
    originalPrice: 2899,
    discount: "15% OFF",
    colorFrom: "from-indigo-600",
    colorTo: "to-blue-600",
  },
  {
    id: 3,
    name: "Enterprise",
    price: 4799,
    originalPrice: 5999,
    discount: "20% OFF",
    colorFrom: "from-red-500",
    colorTo: "to-blue-500",
  },
  // {
  //   id: 4,
  //   name: "Corporate",
  //   price: 4799,
  //   originalPrice: 5999,
  //   discount: "20% OFF",
  //   colorFrom: "from-red-500",
  //   colorTo: "to-blue-500",
  // },
];

function PlanCard({
  plan,
  discount,
  originalPrice,
  price,
  lId,
  reportId = "",
  productId = "",
  id,
  buyNowLabel,
}: {
  id?: number;
  plan: string;
  discount?: string;
  originalPrice?: number;
  price: number;
  reportId?: string;
  productId?: string;
  lId: string;
  buyNowLabel?: string;
}) {
  return (
    <div
      key={plan}
      className={`rounded-lg flex-1 flex flex-col justify-between text-white pricing-side-card-${
        id ?? 0
      } relative`}
    >
      {/* 2026-09-03 — Premium/Enterprise (id 2/3) are two REAL stacked
          Figma frames (outer solid colour, inner translucent glass),
          not a CSS gradient trick (explicitly flagged: no gradients).
          This inner frame is a plain absolutely-positioned sibling,
          `-z-10` so it paints behind the (non-positioned) content below
          per normal stacking order — see `.pricing-side-card-N-inner`
          in style.css. */}
      {(id === 2 || id === 3) && (
        <div
          aria-hidden="true"
          className={`pricing-side-card-${id}-inner absolute inset-0 rounded-lg -z-10 pointer-events-none`}
        />
      )}
      <div className="p-4">
        <div className="mb-2 font-light">{plan}</div>
        <div className="flex items-baseline space-x-2 lg:flex-nowrap md:flex-wrap">
          {!!originalPrice && (
            <span className="line-through text-sm text-gray-5 lg:basis-auto md:basis-full">
              ${originalPrice.toFixed(2)}
            </span>
          )}
          <span className="font-medium">${price.toFixed(2)}</span>
          {/* <span className="text-sm text-gray-5">Per month</span> */}
        </div>
      </div>
      {discount && (
        <span className="pricing-discount-badge absolute top-2 right-2 px-2 py-0.5">
          {discount}
        </span>
      )}
      <div
        className={`pricing-side-card-footer pricing-side-card-footer-${
          id ?? 0
        } rounded-b-lg`}
      >
        <Btn
          href={{
            pathname: !!productId
              ? "/purchase/BuyProduct"
              : !!reportId
                ? "/purchase/buypcrreport"
                : "#",
            query: {
              [`${!!productId ? "ProductId" : !!reportId ? "reportid" : ""}`]:
                productId || reportId,
              LicenseId: lId,
            },
          }}
          pressScale={0.97}
          className={`block text-center w-full text-white py-2 rounded transition ${
            reportId !== "" || productId !== ""
              ? ""
              : "pointer-events-none opacity-55 cursor-not-allowed"
          }`}
        >
          {buyNowLabel || "Buy Now"}
        </Btn>
      </div>
    </div>
  );
}

function PCRPricingCard({
  className,
  displayPayementMethods = true,
  reportId = "",
  productId = "",
  pricingDetails,
  children,
  staticWords,
}: Props) {
  const chooseLabel =
    staticWords?.choose_whats_right_for_you || "Choose What's Right for You";
  const offLabel = staticWords?.off || "OFF";
  const buyNowLabel = staticWords?.buy_now || "Buy Now";
  const viewFullComparisonLabel =
    staticWords?.view_full_comparison || "View Full Comparison";
  const payViaLabel = staticWords?.pay_via || "Pay Via";

  const pricingToPlansType = pricingDetails?.map((item) => ({
    id: item.LicenseId,
    lId: item.LicenseId,
    cId: item.ClusterId,
    name: item.Name,
    price: item.ClusterPrice,
    oldPrice: item.StrikePrice,
    discount: item.DiscountPercent,
  }));

  const modifiedPlans: ModifiedPlan[] = plans.map((plan) => {
    const pricingInfo = pricingToPlansType?.find(
      (p) => String(p.name).toLowerCase() === plan.name.toLowerCase(),
    );
    return pricingInfo
      ? {
          ...plan,
          lId: pricingInfo.lId,
          cId: pricingInfo.cId,
          price: pricingInfo.price,
          originalPrice: Number(pricingInfo.oldPrice)
            ? Number(pricingInfo.oldPrice)
            : undefined,
          discount: Number(pricingInfo.discount)
            ? `${pricingInfo.discount}% ${offLabel}`
            : undefined,
        }
      : {
          ...plan,
          discount: plan.discount
            ? plan.discount.replace(/OFF$/, offLabel)
            : plan.discount,
        };
  });

  return (
    <>
      <div
        className={` lg:mx-auto rounded-lg space-y-3 lg:sticky top-[70px] ${className}`}
      >
        <div className=" bg-gray-4 rounded-lg">
          <div className="pricing-side-card-header rounded-t-lg p-4 mb-1">
            <p className="text-center text-lg text-white">{chooseLabel}</p>
          </div>

          <div className="lg:space-y-2 p-2 tab-lg:flex tab-sm:flex-col gap-2">
            {modifiedPlans.map(
              ({ id, lId, name, price, originalPrice, discount }) => (
                <PlanCard
                  key={name}
                  id={id}
                  reportId={reportId}
                  productId={productId}
                  lId={lId || ""}
                  plan={name}
                  price={Number(price)}
                  originalPrice={originalPrice}
                  discount={discount}
                  buyNowLabel={buyNowLabel}
                />
              ),
            )}
          </div>
          <Btn
            href="#pricing-details-section"
            external
            pressScale={0.97}
            className="block text-center text-blue-1 mt-1 cursor-pointer pb-2"
          >
            {viewFullComparisonLabel}
          </Btn>
        </div>

        {displayPayementMethods && (
          <div className="bg-gray-4 rounded-lg p-2">
            <div className="">
              <p className="text-center font-medium text-black-1 mb-2">
                {payViaLabel}
              </p>
              <div className="grid grid-cols-2 tab-lg:grid-cols-4 tab-sm:grid-cols-2 gap-2">
                <PaymentCards />
              </div>
            </div>
          </div>
        )}
        {children && <div>{children}</div>}
      </div>
    </>
  );
}

export default PCRPricingCard;
