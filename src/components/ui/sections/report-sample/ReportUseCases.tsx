"use client";

// components/ReportUseCases.tsx
import React, { ReactNode } from "react";
import Image from "next/image";
import Icon from "@/components/svgs";
import type { PCRStaticWords } from "@/lib/pcr/lang";

type Props = {
  className?: string;
  useCasesProps?: UseCase[];
  h2Text?: string;
  staticWords?: PCRStaticWords;
};

type UseCase = {
  icon: ReactNode;
  title: string;
  description: string;
};

function ReportUseCases({ className, staticWords }: Props) {
  const useCases: UseCase[] = [
    {
      // icon: <Globe className="text-purple-600 w-6 h-6" />,
      icon: <Icon name="reportUseCaseAnalytics" />,
      title: staticWords?.multi_regional_cost_analyses || "Multi-Regional Cost Analyses",
      description:
        staticWords?.compare_plant_and_operation_costs ||
        "Compare plant and operation costs across regions with a consistent layout for standardized benchmarks for global expansion frameworks.",
    },
    {
      icon: <Icon name="reportUseCaseStudy" />,
      title: staticWords?.feasibility_studies || "Feasibility Studies",
      description:
        staticWords?.validate_project_viability ||
        "Validate project viability with pre-built technical templates and financial assumptions calibrated to your industry.",
    },
    {
      icon: <Icon name="reportUseCaseInvestment" />,
      title: staticWords?.investment_analyses || "Investment Analyses",
      description:
        staticWords?.prioritize_projects_with_metrics ||
        "Prioritise projects with side-by-side capital, return, and risk metrics aligned to your internal investment thresholds.",
    },
    {
      icon: <Icon name="reportUseCaseEvaluations" />,
      title: staticWords?.techno_economic_evaluations || "Techno-Economic Evaluations",
      description:
        staticWords?.link_process_engineering_data ||
        "Link process engineering data with fullchain economics to understand margins, breakeven points, and sensitivities.",
    },
  ];
  return (
    <section
      className={`py-[50px] md:py-12 border border-gray-4 bg-white ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: Image */}
        <div className="space-y-8">
          <div className="stn-pad-x">
            <h2 className="stn-h2 text-purple-1">
              {staticWords?.our_customized_rigorous_reports_help_you_decide_on || "Our customized rigorous reports help you decide on:"}
            </h2>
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
