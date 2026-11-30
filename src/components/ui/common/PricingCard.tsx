import PaymentCards from "./PaymentCards";

type Props = {
  className?: string;
  displayPayementMethods?: boolean;
  pricingDetails?: Record<string, string | number>[];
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
];

function PlanCard({
  plan,
  discount,
  originalPrice,
  price,
  id,
}: {
  id?: number;
  plan: string;
  discount?: string;
  originalPrice?: number;
  price: number;
}) {
  return (
    <div
      key={plan}
      className={`rounded-lg flex-1 text-white pricing-side-card-${
        id ?? 0
      } relative`}
    >
      <div className="p-4">
        <div className="mb-2 font-light">{plan}</div>
        <div className="flex items-baseline space-x-2">
          {!!originalPrice && (
            <span className="line-through text-sm text-gray-5">
              ${originalPrice}
            </span>
          )}
          <span className="font-medium">${price}</span>
          {/* <span className="text-sm text-gray-5">Per month</span> */}
        </div>
      </div>
      {discount && (
        <span className="absolute top-2 right-2 bg-white/20 text-xs text-white px-2 py-0.5 rounded">
          {discount}
        </span>
      )}
      <div className="pricing-side-card-footer  rounded-b-lg">
        <button className=" w-full text-white py-2 rounded transition">
          Buy Now
        </button>
      </div>
    </div>
  );
}

function PricingCard({
  className,
  displayPayementMethods = true,
  pricingDetails,
}: Props) {
  const pricingToPlansType = pricingDetails?.map((item) => ({
    id: item.LicenseId,
    name: item.Name,
    price: item.ClusterPrice,
    oldPrice: item.StrikePrice,
    discount: item.DiscountPercent,
  }));

  const modifiedPlans = plans.map((plan) => {
    const pricingInfo = pricingToPlansType?.find(
      (p) => String(p.name).toLowerCase() === plan.name.toLowerCase()
    );
    return pricingInfo
      ? {
          ...plan,
          price: pricingInfo.price,
          originalPrice: Number(pricingInfo.oldPrice)
            ? `${pricingInfo.oldPrice}`
            : undefined,
          discount: Number(pricingInfo.discount)
            ? `${pricingInfo.discount} OFF`
            : undefined,
        }
      : plan;
  });

  return (
    <>
      <div
        className={`lg:w-fit lg:mx-auto rounded-lg space-y-3 lg:sticky top-[0px] ${className}`}
      >
        <div className=" bg-gray-4 rounded-lg">
          <div className="pricing-side-card-header rounded-t-lg p-4 mb-1">
            <p className="text-center text-lg text-white">
              Choose What&apos;s Right for You
            </p>
          </div>

          <div className="lg:space-y-2 p-2 tab-lg:flex tab-sm:flex-col gap-2">
            {modifiedPlans.map(
              ({ id, name, price, originalPrice, discount }) => (
                <PlanCard
                  key={name}
                  id={id}
                  plan={name}
                  price={Number(price)}
                  originalPrice={Number(originalPrice)}
                  discount={discount}
                />
              )
            )}
          </div>
          <a
            href="#pricing-details-section"
            className="block text-center text-blue-1 mt-1 cursor-pointer pb-2"
          >
            View Full Comparison
          </a>
        </div>

        {displayPayementMethods && (
          <div className="bg-gray-4 rounded-lg p-2">
            <div className="">
              <p className="text-center font-medium text-black-1 mb-2">
                Pay Via
              </p>
              <div className="grid grid-cols-2 tab-lg:grid-cols-4 tab-sm:grid-cols-2 gap-2">
                {/* {paymentMethods.map((method) => (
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
                ))} */}
                <PaymentCards />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default PricingCard;
