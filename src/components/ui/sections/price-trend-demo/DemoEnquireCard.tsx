import Image from "next/image";
import Btn from "@/components/ui/common/Btn";

const TRUST_POINTS = [
  "Region-wise pricing across global markets",
  "Historical data, forecasts & price drivers",
  "Analyst-validated, procurement-ready intelligence",
];

const PAYMENT_ICONS = [
  { src: "/price-trends/master.webp", alt: "Mastercard" },
  { src: "/price-trends/wire.webp", alt: "Wire" },
  { src: "/price-trends/visa.webp", alt: "VISA" },
  { src: "/price-trends/stripe.webp", alt: "Stripe" },
];

export default function DemoEnquireCard({
  productName,
  pricerequestHref,
}: {
  productName: string;
  pricerequestHref: string;
}) {
  return (
    <div className="space-y-5">
      <div className="pr-gradient-1 rounded-2xl p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
          Latest Price Trends
        </p>
        <h2 className="mt-2 text-xl font-semibold">
          Need the latest {productName} prices?
        </h2>
        <p className="mt-2 text-sm text-white/85 leading-relaxed">
          Get real-time price assessments, historical trends and forecasts
          across key global markets.
        </p>
        <Btn
          href={pricerequestHref}
          pressScale={0.97}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-purple-1 hover:bg-gray-1 transition-colors"
        >
          Enquire Now
        </Btn>
      </div>
      <div className="rounded-2xl border border-gray-4 bg-white p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-1">
          Why Procurement Resource
        </p>
        <ul className="mt-3 space-y-3 text-sm text-black-2 list-disc list-inside">
          {TRUST_POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="mt-5 flex items-center gap-3 border-t border-gray-4 pt-4">
          {PAYMENT_ICONS.map((icon) => (
            <Image
              key={icon.alt}
              src={icon.src}
              alt={icon.alt}
              width={36}
              height={24}
              className="h-6 w-auto object-contain opacity-80"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
