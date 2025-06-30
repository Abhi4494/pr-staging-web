"use client";

// components/ReportUseCases.tsx
import React, { ReactNode } from "react";
import Image from "next/image";
import Icon from "@/components/svgs";

type Props = {
  className?: string;
};

type UseCase = {
  icon: ReactNode;
  title: string;
  description: string;
};

const useCases: UseCase[] = [
  {
    // icon: <Globe className="text-purple-600 w-6 h-6" />,
    icon: <Icon name="reportUseCaseAnalytics" />,
    title: "Multi-regional Cost Analyses",
    description:
      "At Procurement Resource our analysts are selected after they are assessed thoroughly on having required qualities so that they can work",
  },
  {
    icon: <Icon name="reportUseCaseStudy" />,
    title: "Feasibility Studies",
    description:
      "At Procurement Resource our analysts are selected after they are assessed thoroughly on having required qualities so that they can work",
  },
  {
    icon: <Icon name="reportUseCaseInvestment" />,
    title: "Investment Analyses",
    description:
      "At Procurement Resource our analysts are selected after they are assessed thoroughly on having required qualities so that they can work",
  },
  {
    icon: <Icon name="reportUseCaseEvaluations" />,
    title: "Techno-economic Evaluations",
    description:
      "At Procurement Resource our analysts are selected after they are assessed thoroughly on having required qualities so that they can work",
  },
];

function ReportUseCases({ className }: Props) {
  return (
    <section
      className={`py-[50px] md:py-12 border border-gray-4 bg-white ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: Image */}
        <div className="space-y-8">
          <div className="stn-pad-x">
            <h2 className="stn-h2 text-purple-1">Use Our Report As</h2>
            <p className="">
              At Procurement Resource our analysts are selected after they are
              assessed thoroughly on having required qualities so that they can.
            </p>
          </div>
          <Image
            src="/report-use-case.webp" // Replace with actual path
            width={500}
            height={500}
            alt="Team working"
            className="rounded-lg shadow-lg w-full"
          />
        </div>

        {/* Right: Use cases */}
        <div className="relative px-4 xl:px-28 flex flex-col h-full gap-6 justify-between">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="relative z-10 flex items-start space-x-4"
            >
              {useCase.icon}
              <div className="space-y-4">
                <p className="font-medium text-black-1 text-lg md:text-xl">
                  {useCase.title}
                </p>
                <p className="text-gray-6">{useCase.description}</p>
              </div>
            </div>
          ))}
          <div className="absolute h-[80%] lg:h-[85%] w-1 bg-gray-4 left-8 xl:left-32"></div>
        </div>
      </div>
    </section>
  );
}

export default ReportUseCases;
