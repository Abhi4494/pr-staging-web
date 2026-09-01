"use client";
import React from 'react'
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Btn from "../../common/Btn";

interface DataInfoProps {
  title: string;
  description: string;
  imageSrc: string;
  linkHref: string;
  linkLabel?: string;
  reverse?: boolean;
}

function DatInfoCard({
  title,
  description,
  imageSrc,
  linkHref,
  linkLabel = "Learn More",
  reverse = false
}: DataInfoProps) {
  return (
    <div
      className={`flex flex-col md:flex-row items-center md:items-center xl:items-center justify-between gap-8 bg-white  w-full ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="flex-1 min-w-[260px]">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-4">{title}</h2>
        <p className="text-black-1 text-lg mb-8 leading-relaxed">{description}</p>
        <Btn href={linkHref} pressScale={0.97} className="flex items-center gap-2 text-purple-2 text-lg font-medium group w-max mt-2 border-b border-bg-purple-2 py-1">
          {linkLabel}
          <span className="inline-flex bg-purple-2 rounded-xs text-white transition-transform duration-300 group-hover:translate-x-2">
            <ChevronRight size={19} />
          </span>
        </Btn>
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

const DataCards = () => {
  const cards = [
    {
      title: "Spend Analytics",
      description:
        "Use data-driven insights to improve sourcing strategies, optimize costs, and strengthen supplier negotiations. Our Spend Analytics tool identifies savings opportunities and supports smarter procurement decisions.",
      imageSrc: "/data-analytics/spend-analytics.webp",
      linkHref: "/spend-analytics",
      linkLabel: "Learn More",
    },
    {
      title: "Complexity Reduction Tool",
      description:
        "Our Complexity Reduction Tool is designed to simplify procurement processes, reduce supply chain complexities, and optimize sourcing strategies. By identifying inefficiencies and streamlining decision-making, we help you cut unnecessary costs and improve supplier negotiations, resulting in a more agile and cost-effective procurement operation.",
      imageSrc: "/data-analytics/complexity-reduction-program.webp",
      linkHref: "/complexity-reduction",
      linkLabel: "Learn More",
    },
  ];

  return (
    <section className="stn-pad-x py-[25px] md:py-[50px]">
      <div className="flex flex-col gap-2 md:gap-4 w-full space-y-6">
        {cards.map((card, index) => (
          <DatInfoCard key={index} {...card} reverse={index % 2 !== 0} />
        ))}
      </div>
    </section>
  );
};

export default DataCards;
