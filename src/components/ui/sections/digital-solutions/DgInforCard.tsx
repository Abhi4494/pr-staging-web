import React from 'react'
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
    linkLabel = "Learn More"
}: InfoCardProps) {
    return (
        <div className="flex flex-col md:flex-row items-center md:items-center xl:items-center justify-between gap-8 bg-white xl:py-6 py-4   w-full space-y-4">
            <div className="flex-1 min-w-[260px]">
                <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-4">{title}</h2>
                <p className="text-black-1 text-lg mb-8 leading-relaxed">{description}</p>
                <Link href={linkHref} className="flex items-center gap-2 text-purple-2 text-lg font-medium group w-max mt-2 border-b border-bg-purple-2 py-1">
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
                    description="A comprehensive database of historical and forecast data of 500+ commodities and utilities across key markets. The platform provides actionable insights on price trends, volatility, and market drivers to support informed procurement decisions."
                    imageSrc="/digital/ds01.webp"
                    linkHref="/learn-more"
                    linkLabel="Learn More"
                />
                <InfoCard
                    title="Global Trade Data Analytics"
                    description="Gain a competitive edge with trade intelligence for 25+ countries. Our platform analyzes global import-export data, supplier landscapes, and trade flows, helping businesses identify sourcing opportunities, benchmark procurement performance, mitigate risks, and optimize supply chain strategies."
                    imageSrc="/digital/ds02.webp"
                    linkHref="/cost-analysis"
                    linkLabel="Learn More"
                />
                <InfoCard
                    title="Digital Should Cost Model"
                    description="Optimize cost negotiations with our AI-powered Should Cost Model, which provides precise cost breakdowns for raw materials, labor, utilities, and overheads. This tool empowers procurement teams with data-driven insights for supplier discussions and cost benchmarking."
                    imageSrc="/digital/ds03.webp"
                    linkHref="/procurement-intelligence"
                    linkLabel="Learn More"
                />

                <InfoCard
                    title="Sourcing Compass (FOB to DDP Converter)"
                    description="Simplify landed cost calculations with our Sourcing Compass tool, which converts FOB prices to DDP by factoring in duties, freight, taxes, and other logistics costs. Ensure total cost visibility and make smarter sourcing decisions with accurate cost comparisons."
                    imageSrc="/digital/ds04.webp"
                    linkHref="/procurement-intelligence"
                    linkLabel="Learn More"
                />


                <InfoCard
                    title="Sustainability Tracker"
                    description="Monitor and evaluate supplier performance through our comprehensive dashboard. With real-time analytics on delivery times, quality scores, and compliance metrics, businesses can foster stronger supplier relationships and drive continuous improvements."
                    imageSrc="/digital/ds05.webp"
                    linkHref="/procurement-intelligence"
                    linkLabel="Learn More"
                />
            </div>
        </section>
    );
};

export default DgInforCard;