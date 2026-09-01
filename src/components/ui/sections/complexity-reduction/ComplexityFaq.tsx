"use client";
import React, { useState } from "react";
import Btn from "../../common/Btn";

interface Step {
  title: string;
  description?: string[];
}

const steps: Step[] = [
  {
    title: "What is Business Complexity?",
    description: [
      "<strong>Business complexity</strong> refers to operational burden caused by an excessive number of <strong>SKUs, raw materials, packaging types, and suppliers</strong>. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our <strong>Complexity Reduction Tool</strong> identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
    ],
  },
  {
    title: "What is SKU Complexity",
    description: [
      "SKU complexity arises when there are too many product variants with minimal differentiation or value contribution. This can strain production planning, inventory management, and supplier coordination. Our tool analyses SKUs based on volume, frequency, margin, and demand variability—enabling organizations to rationalize portfolios and reduce cost without sacrificing performance.",
    ],
  },
  {
    title: "What causes Raw Material Complexity?",
    description: [
      "<strong>Raw material complexity</strong> results from the use of multiple, overlapping or unnecessary materials across product lines, increasing <strong>sourcing, inventory, logistics and compliance costs</strong>. Our Complexity tool consolidates material data across SKUs, flags redundancies, and recommends <strong>material standardization strategies</strong> to improve procurement efficiency and reduce operational risk.",
    ],
  },
  {
    title: "How does packaging complexity impact supply chain operations?",
    description: [
      "<strong>Packaging complexity</strong> occurs when too many format types, sizes, or custom components disrupt production efficiency, increased warehousing space, and inconsistent customer experience. We assess packaging usage patterns, performance, and volume to highlight low-impact or redundant formats that can be simplified to improve planning, reduce costs, and enhance sustainability.",
    ],
  },
  {
    title: "What is Supplier Complexity and how is it managed?",
    description: [
      "<strong>Supplier complexity</strong> results from managing too many vendors, inconsistent performance, or overlapping sourcing relationships, leading to challenges in contract management, risk mitigation and cost control. By performing <strong>supplier performance benchmarking using</strong> our tool, we evaluate delivery, quality, cost, and compliance metrics to evaluate suppliers and recommend rationalization or strategic sourcing decisions.",
    ],
  },
  {
    title: "Why is Complexity Reduction Important for business performance?",
    description: [
      "Excessive complexity slows down decision-making, increases operational costs, and reduces organisational responsiveness. Complexity reduction helps improve supply chain efficiency, increase resilience, and unlock measurable cost savings. Our tool enables this by converting fragmented operational data into clear visibility, quantified impact, and targeted simplification strategies for long-term business growth.",
    ],
  },
  {
    title: "What role does data taxonomy play in complexity analysis?",
    description: [
      "A consistent data taxonomy ensures that SKUs, materials, packaging, and supplier data are categorized and analysed correctly. This enables accurate scoring, segmentation, and cross-functional alignment in complexity reduction efforts.",
    ],
  },
];

const ComplexityFaq = () => {
  const [openStep, setOpenStep] = useState<number | null>(0);
  return (
    <section className="order-report-section scroll-m-[140px]">
      <div className="or-container bg-white stn-pad-x md:py-12 py-6">
        <div className="or-header mb-4">
          <h2 className="stn-h2 font-normal! text-purple-1">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {steps.map((step, idx) => (
            <div key={idx} className="border border-gray-200 rounded-md">
              <Btn
                pressScale={0.99}
                className={`flex flex-col w-full text-left transition-colors duration-200 bg-white rounded-xl ${
                  openStep === idx ? "" : ""
                }`}
                onClick={() => setOpenStep(openStep === idx ? null : idx)}
              >
                <div className="flex items-center p-4 py-2 order-rep-gradient lg:w-[60%] w-full">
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
                            dangerouslySetInnerHTML={{ __html: text }}
                          >
                            {/* {text} */}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Btn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComplexityFaq;

// <p
//   key={i}
//   className=" border border-indigo-100 p-3 rounded-xl"
// >
//   {text}
// </p>
