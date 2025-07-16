"use client";
import React, { useState } from "react";

interface Step {
    title: string;
    description?: string[];
}

const steps: Step[] = [
    {
        title: "What is Business Complexity?",
        description: [
            "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
        ],
    },
    {
        title: "What is SKU Complexity",
        description: [
            "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
        ],
    },
    {
        title: "What causes Raw Material Complexity?",
        description: [
            "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
        ],
    },
    {
        title: "How does packaging complexity impact supply chain operations?",
        description: [
             "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
        ],
    },
    {
        title: "What is Supplier Complexity and how is it managed?",
        description: [
           "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
        ],
    },
    {
        title: "Why is Complexity Reduction Important for business performance?",
        description: [
            "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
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
                            <button
                                className={`flex flex-col w-full text-left transition-colors duration-200 bg-white rounded-xl ${openStep === idx ? "" : ""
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
    )
}

export default ComplexityFaq