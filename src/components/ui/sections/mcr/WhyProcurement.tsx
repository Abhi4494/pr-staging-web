"use client";

import { H2, H3 } from "../../containers/Header";
import Section from "../../containers/Section";
import Icon from "@/components/svgs";

import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

const features = [
  {
    number: "01",
    title: "Right People",
    description:
      "Procurement Resources’ Production Cost Analysis Reports examine costs associated with the industrial production of a specified location-based product.",
  },
  {
    number: "02",
    title: "Right Methodology",
    description:
      "These reports provide in-depth insights into the cost factors influencing the manufacturing of consumer electronics across different regions.",
  },
  {
    number: "03",
    title: "Right Support",
    description:
      "These reports provide in-depth insights into the cost factors influencing the manufacturing of consumer electronics across different regions.",
  },
  {
    number: "04",
    title: "Automotive Industry",
    description:
      "The analysis covers production costs in the automotive sector, detailing the financial expenditures of various components and labor.",
  },
];

export default function WhyProcurement() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (inView) setAnimate(true);
  }, [inView]);

  return (
    <Section secRef={ref} className="bg-white py-[50px] lg:py-[80px]">
      <div className="mb-10">
        <H2>Why Procurement Resources</H2>
        <p className="text-black-1 text-lg">Explore our features for you</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <div
            key={i}
            className={`pt-18 p-6 bg-gray-4 transform transition-all duration-700 ease-out  ${
              animate
                ? `opacity-100 translate-y-0 delay-[${i * 500}ms]`
                : "opacity-100 relative z-0 translate-y-70"
            }`}
            style={{ transitionDelay: `${i * 1000}ms` }}
          >
            <div className="text-purple-1 mb-4">
              <Icon name="longArrowup" />
            </div>
            <H3 color="text-purple-1" className="mb-3">
              <span className="block stn-h3 mb-4">{feature.number}</span>
              <span className="block text-lg md:text-2xl">{feature.title}</span>
            </H3>
            <p className="text-purple-1 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
