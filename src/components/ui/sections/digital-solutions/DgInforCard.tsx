import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface InfoCardProps {
  title: string;
  description: string;
  imageSrc: string;
  linkHref: string;
  linkLabel?: string;
}

function InfoCard({
  title,
  description,
  imageSrc,
  linkHref,
  linkLabel = "Learn More",
}: InfoCardProps) {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-center xl:items-center justify-between gap-8 bg-white xl:py-6 py-4   w-full space-y-4">
      <div className="flex-1 min-w-[260px]">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-4">
          {title}
        </h2>
        <p
          className="text-black-1 text-lg mb-8 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: description }}
        >
          {/* {description} */}
        </p>
        <Link
          href={linkHref}
          className="flex items-center gap-2 text-purple-2 text-lg font-medium group w-max mt-2 border-b border-bg-purple-2 py-1"
        >
          {linkLabel}
          <span className="inline-flex bg-purple-2 rounded-xs text-white transition-transform duration-300 group-hover:translate-x-2">
            <ChevronRight size={19} />
          </span>
        </Link>
      </div>
      <div className="flex-1 flex justify-center xl:justify-end items-center w-full">
        <Image
          src={imageSrc}
          alt={title}
          width={618}
          height={375}
          className="rounded-xl object-cover w-full md:min-w-[200px] h-auto"
          priority
        />
      </div>
    </div>
  );
}

const DgInforCard = () => {
  return (
    <section className="stn-pad-x py-[25px] md:py-[50px]">
      <div className="flex flex-col gap-2 md:gap-4 w-full">
        <InfoCard
          title="Price Database"
          description="Our Price Database covers an extensive portfolio of 1,000+ products across 9+ industries, offering region-specific pricing intelligence tailored to your needs. You can track commodity and input prices across selected geographies on a daily, weekly, or quarterly basis, helping you monitor movements, compare trends, and plan procurement with greater accuracy."
          imageSrc="/digital/ds01.webp"
          linkHref="/learn-more"
          linkLabel="Learn More"
        />
        <InfoCard
          title="Procure360"
          description="<strong>Procure360</strong> is a trade intelligence platform that provides clear visibility into global sourcing, pricing, and supplier dynamics using detailed customs and shipment data. It enables procurement teams to benchmark prices, track material flows, identify alternative suppliers and origins, and analyse competitor sourcing patterns. By converting complex trade data into actionable insights, Procure360 supports stronger sourcing decisions, risk management, and cost optimisation."
          imageSrc="/digital/ds02.webp"
          linkHref="/cost-analysis"
          linkLabel="Learn More"
        />
        <InfoCard
          title="Digital Should Cost Model"
          description="Our Digital Should Cost Models translate detailed production cost structures into live, usable tools. Built using validated raw material prices, utilities, labour, overheads, and regional inputs, these models allow teams to test scenarios, benchmark suppliers, and support negotiations with clear, transparent cost logic that updates as market conditions change."
          imageSrc="/digital/ds03.webp"
          linkHref="/procurement-intelligence"
          linkLabel="Learn More"
        />

        <InfoCard
          title="Sourcing Compass (FOB to DDP Converter)"
          description="Sourcing Compass is designed to bring clarity to complex sourcing decisions by consolidating pricing, tariffs, freight, inland logistics, duties, and taxes into a single landed-cost view. It helps procurement teams compare suppliers, routes, ports, and incoterms on a like-for-like basis, identify hidden cost drivers, and pinpoint the most cost-effective sourcing options across regions. By translating fragmented logistics and pricing inputs into structured cost intelligence, it supports confident sourcing decisions and stronger supplier negotiations."
          imageSrc="/digital/ds04.webp"
          linkHref="/procurement-intelligence"
          linkLabel="Learn More"
        />

        <InfoCard
          title="Sustainability Tracker"
          description="Sustainability Tracker helps procurement teams monitor sustainability practices across suppliers, sourcing routes, and manufacturing stages. It provides visibility into supplier compliance, process-level sustainability indicators, and value chain alignment with environmental and regulatory standards, enabling informed sourcing decisions and ongoing monitoring of sustainability performance across the supply base."
          imageSrc="/digital/ds05.webp"
          linkHref="/procurement-intelligence"
          linkLabel="Learn More"
        />
      </div>
    </section>
  );
};

export default DgInforCard;
