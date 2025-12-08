"use client";

import Image from "next/image";
import React from "react";

const caseStudies = [
  {
    id: 1,
    title: "Case Study 1",
    image: "/pcr-images/image1.webp",
    description:
      "Procurement Resource's Production Cost Analysis Reports examine costs associated with the industrial production of a specified location-based plant and the continuing costs associated with its daily operation. Our platform provides production cost reports and prefeasibility reports for around 400+ products. The reports are available in different versions according to the customers’ needs.",
    reverse: false,
  },
  {
    id: 2,
    title: "Case Study 2",
    image: "/pcr-images/image2.webp",
    description:
      "Our custom market intelligence dashboards help procurement teams monitor pricing, supply-demand dynamics, and vendor performance. Through real-time visualizations and benchmarked KPIs, clients can optimize sourcing decisions and reduce procurement risk across their supplier network.",
    reverse: true,
  },
  {
    id: 3,
    title: "Case Study 3",
    image: "/pcr-images/image3.webp",
    description:
      "We supported a Fortune 500 company with an end-to-end cost breakdown for setting up a new manufacturing plant in Southeast Asia. The analysis included raw material prices, CAPEX & OPEX projections, location comparison, and ROI simulations tailored to client-specific constraints.",
    reverse: false,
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
          <h2 className="text-2xl md:text-3xl  font-medium text-purple-1 mb-4">
            {title}
          </h2>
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
