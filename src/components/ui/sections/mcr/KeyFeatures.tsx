"use client";

import Image from "next/image";
import Section from "../../containers/Section";
import { H2 } from "../../containers/Header";

type Props = {
  className?: string;
};

const Data = [
  {
    id: 1,
    title: "cost structure breakdown",
    description:
      "Detailed assessment of raw materials, utilities, labour, and overheads, supported by complete variable and fixed cost modelling.",
    imageSrc: "/mcr-images/image-card-1.webp",
  },
  {
    id: 2,
    title: "Investment details",
    description:
      "Comprehensive breakdown of capital requirements including land, machinery, civil works, auxiliary systems, engineering charges, and working capital.",
    imageSrc: "/mcr-images/image-card-2.webp",
  },
  {
    id: 3,
    title: "Regional Analysis",
    description:
      "Evaluation of global and regional market behaviour, pricing trends, demand outlook, and competitive positioning relevant to the project.",
    imageSrc: "/mcr-images/image-card-6.webp",
  },
  {
    id: 4,
    title: "Raw Material & Utility Requirements",
    description:
      "Specifications, consumption norms, sourcing considerations, and cost implications for all key inputs and utilities.",
    imageSrc: "/mcr-images/image-card-5.webp",
  },
  {
    id: 5,
    title: "Project Economics",
    description:
      "Full financial evaluation covering income and expenditure projections, NPV, IRR, payback period, and profitability metrics.",
    imageSrc: "/mcr-images/image-card-3.webp",
  },
  {
    id: 6,
    title: "Process Flow & Technical Insights",
    description:
      "Clear mapping of the manufacturing route, process stages, operating parameters, and equipment specifications.",
    imageSrc: "/mcr-images/image-card-4.webp",
  },
];

export default function KeyFeatures({ className }: Props) {
  const style = {
    borderRadius: "8.231px",
    background: "var(--Card-Color, rgba(62, 56, 56, 0.10))",
    backdropFilter: "blur(36.00981140136719px)",
  };

  return (
    <>
      <Section
        className={`mcr-key-feature-gradient bg-scroll ${className ?? ""}`}
      >
        <div className={`relative transition-all duration-300`}>
          <div className="bg-white-1 backdrop-blur-[10.25px] pt-12 pb-4 sticky top-0 z-40">
            <H2 color="text-white">Key Features</H2>
          </div>

          <div className="rounded-xl shadow-xl w-full flex flex-col justify-between items-center gap-8 pt-0 p-4 md:p-8 lg:p-12 text-white overflow-y-auto scroll-smooth scrollbar-hide">
            {Data &&
              Data.length > 0 &&
              Data?.map(({ id, title, description, imageSrc }) => {
                return (
                  <div
                    key={id}
                    className="bg-key-feature-card backdrop-blur-[36px] border-[0.5px] border-white/10 rounded-[14px] w-full flex flex-col md:flex-row justify-between items-center gap-8 p-4 md:p-8 lg:p-12 text-white"
                  >
                    <div className="md:w-[70%]">
                      <p className="text-lg lg:text-2xl xl:text-3xl font-medium uppercase tracking-wide mb-2 ">
                        {title}
                      </p>
                      <p className="text-sm md:text-base leading-relaxed text-gray-300">
                        {description}
                      </p>
                    </div>
                    <div className="relative xl:h-[313px] w-full md:w-[30%] flex items-center justify-center">
                      <div
                        style={style}
                        className="m-4 flex relative items-center justify-center"
                      >
                        <Image
                          src={imageSrc}
                          alt="3D Cube"
                          width={500}
                          height={500}
                          className="w-full h-full object-contain"
                          priority
                        />
                      </div>
                      {/* <div style={style} className="absolute inset-0 m-4"></div> */}
                      <div className="absolute top-0 left-0 size-21 border-[1.4px] border-r-0 border-b-0 border-white rounded-tl-lg"></div>
                      <div className="absolute top-0 right-0 size-21 border-[1.4px] border-l-0 border-b-0 border-white rounded-tr-lg"></div>
                      <div className="absolute bottom-0 left-0 size-21 border-[1.4px] border-r-0 border-t-0 border-white rounded-bl-lg"></div>
                      <div className="absolute bottom-0 right-0 size-21 border-[1.4px] border-l-0 border-t-0 border-white rounded-br-lg"></div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </Section>
    </>
  );
}
// This component renders a section with key features of the MCR platform.
