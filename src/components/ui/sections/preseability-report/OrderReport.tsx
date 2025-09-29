"use client";
import React, { useState } from "react";

interface Step {
  title: string;
  description?: string[];
}

type Props = {
  ref?: React.Ref<HTMLDivElement | null>;
};

const steps: Step[] = [
  {
    title: "Select Your license Type",
    description: [
      "Review the available license options and choose the one that best fits your needs.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Click Buy Now",
    description: [
      "Review the available license options and choose the one that best fits your needs.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Complete Registration",
    description: [
      "Review the available license options and choose the one that best fits your needs.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Choose Your Payment Method",
    description: [
      "Review the available license options and choose the one that best fits your needs.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Confirm Your Purchase",
    description: [
      "Review the available license options and choose the one that best fits your needs.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Access Your Report",
    description: [
      "Review the available license options and choose the one that best fits your needs.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
];

function OrderReport({ ref }: Props) {
  const [openStep, setOpenStep] = useState<number | null>(0);
  return (
    <>
      <section ref={ref} className="order-report-section scroll-m-[140px]">
        <div className="or-container bg-gray-1 stn-pad-x md:py-12 py-6">
          <div className="or-header mb-4">
            <h2 className="stn-h2 font-normal! text-purple-1">
              How to Order Your Report?
            </h2>
          </div>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div key={idx} className="border border-gray-200 rounded-md">
                <button
                  className={`flex flex-col w-full text-left transition-colors duration-200 bg-white rounded-xl ${
                    openStep === idx ? "" : ""
                  }`}
                  onClick={() => setOpenStep(openStep === idx ? null : idx)}
                >
                  <div className="flex items-center p-4 py-2 order-rep-gradient lg:w-1/2">
                    <div className="font-extralight flex-shrink-0 text-purple-4 rounded-full flex items-center justify-center text-2xl md:text-7xl mr-4">
                      {idx + 1}
                    </div>
                    <p className="text-lg lg:text-2x text-black-1 basis-full">
                      {step.title}
                    </p>
                  </div>
                  {openStep === idx && (
                    <div className="bg-white p-4">
                      {openStep === idx && step.description && (
                        <div className="mt-2 md:gap-4 tab-sm:space-y-2 text-purple-2 bg-white flex tab-sm:flex-col">
                          {step.description.map((text, i) => (
                            <p
                              key={i}
                              className=" border border-indigo-100 p-3 rounded-xl"
                            >
                              {text}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default OrderReport;
