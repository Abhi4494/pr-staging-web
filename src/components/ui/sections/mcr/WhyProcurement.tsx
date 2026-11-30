"use client";

import { H2, H3 } from "../../containers/Header";
import Section from "../../containers/Section";
import Icon from "@/components/svgs";

import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

const features = [
  {
    number: "01",
    title: "Technical Expertise",
    description:
      "Our analysts specialise in process engineering, cost modelling, and market assessment, ensuring every report reflects accurate, industry-aligned methodology.",
  },
  {
    number: "02",
    title: "Structured Methodology",
    description:
      "Each study follows a disciplined framework covering process flow, raw materials, utilities, investment, operating costs, and full project economics.",
  },
  {
    number: "03",
    title: "Reliable Support",
    description:
      "From initial scoping to post-delivery discussions, our team provides consistent guidance to help you interpret results and apply insights effectively.",
  },
  {
    number: "04",
    title: "Industry-Wide Coverage",
    description:
      "We deliver detailed plant project reports across chemicals, energy, food, pharmaceuticals, and other key manufacturing sectors, enabling cross-industry comparison and evaluation.",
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
        <H2>Why Procurement Resource is your trusted procurement intelligence firm</H2>
        <p className="text-black-1 text-lg hidden">Explore our features for you</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <div
            key={i}
            className={`pt-18 p-6 bg-gray-4 transform transition-all duration-400 ease-in  ${
              animate
                ? `translate-y-0 delay-[${i * 400}ms]`
                : "relative z-0 md:translate-y-70"
            }`}
            style={{ transitionDelay: `${i * 400}ms` }}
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
