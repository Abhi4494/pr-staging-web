"use client";

import Image from "next/image";
import React from "react";

const caseStudies = [
  {
    id: 1,
    title: "Linear Alkyl Benzene (LAB) - Cost of Production (China)",
    image: "/pcr-images/image1.webp",
    description:
      "Procurement Resource benchmarked LAB production costs across key Chinese suppliers, identifying key cost components like raw materials and utilities. This led to a 20% cost reduction in supplier contracts.",
    reverse: false,
  },
  {
    id: 2,
    title: "FMCG Company - Digital Cost Models",
    image: "/pcr-images/image2.webp",
    description:
      "Procurement Resource developed real-time cost models for an FMCG company, providing continuous production cost insights. The solution resulted in a 15% cost reduction, saving $8 million annually.",
    reverse: true,
  },
  {
    id: 3,
    title: "Fortified Staples & Premixes - Market Landscape in India",
    image: "/pcr-images/image3.webp",
    description:
      "Procurement Resource analyzed India's fortified staples market, evaluating production volumes and supplier capabilities. This helped the client refine fortification strategies and optimize procurement decisions.",
    reverse: false,
  },
  {
    id: 4,
    title: "Optimizing Linear Alkyl Benzene Procurement for FMCG Company",
    image: "/pcr-images/image1.webp",
    description:
      "Procurement Resource helped an FMCG client optimize LAB procurement costs by benchmarking 20+ suppliers. This improved supplier negotiations and led to a 15% reduction in procurement costs.",
    reverse: true,
  },
];

type CaseStudyBlockProps = {
  image: string;
  title: string;
  description: string;
  reverse?: boolean;
};

const CaseStudyBlock: React.FC<CaseStudyBlockProps> = ({
  image,
  title,
  description,
  reverse = false,
}) => {
  return (
    <div className={`w-full pb-0 md:pt-10 md:pb-10 last:pb-0`}>
      <div
        className={`w-full mx-auto flex flex-col md:flex-row  ${
          reverse ? "md:flex-row-reverse" : ""
        } items-center gap-8`}
      >
        <div className="w-full md:w-1/2">
          <Image
            src={image}
            width={500}
            height={500}
            alt={title}
            className="shadow-md w-full h-auto object-cover"
          />
        </div>
        <div className="w-full md:w-1/2">
          {/* <h2 className="text-2xl md:text-3xl  font-medium text-purple-1 mb-4">
            {title}
          </h2> */}
          <h3 className="text-2xl md:text-3xl  font-medium text-purple-1 mb-4">
            {title}
          </h3>
          <p className="text-base md:text-lg text-gray-6 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

const CaseStudy = () => {
  return (
    <section className="w-full mb-0 stn-pad-x bg-white py-[25px] md:py-[50px]">
      <div className="w-full  flex flex-col">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1">
          Case Studies
        </h2>
        <p className="my-2 text-black-1">
          Our case studies highlight real project scenarios handled by our team,
          showcasing practical outcomes and measurable results. Our analysts
          bring experience from a wide range of assignments, giving each study
          technical depth and industry relevance.
        </p>
      </div>
      <div>
        {caseStudies.map((study) => (
          <CaseStudyBlock
            key={study.id}
            image={study.image}
            title={study.title}
            description={study.description}
            reverse={study.reverse}
          />
        ))}
      </div>
    </section>
  );
};

export default CaseStudy;
