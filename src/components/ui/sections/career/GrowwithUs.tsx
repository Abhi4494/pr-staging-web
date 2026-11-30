"use client";
import React from 'react'
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import Btn from "../../common/Btn";

const TABS = [
    {
        label: "Pricing Analyst",
        image: "/career/tab.webp",
        title: "Explore Opportunities",
        content:
            "Build and maintain dynamic cost models for a wide range of commodities and feedstocks. You will conduct primary and secondary research to gather critical market intelligence, analyse pricing data, and generate actionable insights. ",
        link: "explore-opportunities",
    },
    {
        label: "Senior Pricing Analyst",
        image: "/career/tab.webp",
        title: "Explore Opportunities",
        content:
            "Drive profitability by architecting advanced cost models for complex commodities and feedstocks. Spearhead market intelligence initiatives through primary and secondary research, uncover strategic insights through deep pricing analysis, and implement data-driven pricing strategies that deliver measurable business impact.",
        link: "explore-opportunities",
    },
    {
        label: "Content Writer",
        image: "/career/tab.webp",
        title: "Explore Opportunities",
        content:
            "As a Content Writer, you'll craft diverse formats—from pricing articles and newsletters to blogs and in-depth reports. Your most critical asset? A versatile and adaptable writing style, paired with a genuine curiosity to master new subjects and formats. A strong scientific background is essential, providing the foundational knowledge necessary for success in this role.",
        link: "explore-opportunities",
    },
    {
        label: "Sr. Content Writer",
        image: "/career/tab.webp",
        title: "Explore Opportunities",
        content:
            "Suited for content creators with a demonstrated experience in market research, business insights, and market intelligence content, but we don’t limit you to this! Content writers with full-time work experience of more than 2 years and a science background in their graduation are welcome!",
        link: "explore-opportunities",
    },
    {
        label: "Business Analyst",
        image: "/career/tab.webp",
        title: "Explore Opportunities",
        content:
            "Drive operational and financial excellence by analysing business processes, designing optimized workflows, and delivering data-backed strategic recommendations to key stakeholders.",
        link: "explore-opportunities",
    },

];

const GrowwithUs = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    return (
        <div className="">
            <div className="w-full">
                {/* Nav */}
                <nav className="flex flex-col md:flex-row gap-2 justify-center mx-auto md:gap-10 bg-indigo-50 px-4 rounded-lg">
                    {TABS.map((tab, idx) => (
                        <Btn
                            key={tab.label}
                            pressScale={0.98}
                            className={`md:py-5 py-2 transition-colors duration-200
              ${activeIndex === idx
                                    ? "text-purple-2 border-b-2 xl:text-lg  border-purple-1 font-normal"
                                    : "text-black-1 border-b-2 xl:text-lg border-transparent font-normal"
                                }
              focus:outline-none focus:text-purple-1
            `}
                            onClick={() => setActiveIndex(idx)}
                        >
                            {tab.label}
                        </Btn>
                    ))}
                </nav>

                {/* Content */}
                <div className="flex stn-pad-x py-8 md:py-16 max-w-6xl mx-auto flex-col md:flex-row mt-6 items-center gap-12">
                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src={TABS[activeIndex].image}
                            alt={TABS[activeIndex].label}
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col items-start">
                        <h2 className="text-2xl md:text-3xl font-medium text-black-1 mb-6">{TABS[activeIndex].title}</h2>
                        <p className="mb-6 text-black-1 text-base text-justify leading-relaxed">{TABS[activeIndex].content}</p>

                        <Btn
                            href={TABS[activeIndex].link}
                            pressScale={0.97}
                            className="link-custom"
                        >
                            View Jobs
                            <span className="link-custom-span">
                                <ChevronRight size={20} />
                            </span>
                        </Btn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrowwithUs;