import React from 'react'
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { useState } from "react";

const TABS = [
    {
        label: "Consulting and Research",
        image: "/career/tab.webp",
        title: "Explore Opportunities",
        content:
            "Employ and examine skills analytically to solve issues, shape industries and guide decisions. A dynamic path for continuous and impactful learning.",
        link: "#",
    },
    {
        label: "Sales and Marketing",
        image: "/career/tab.webp",
        title: "Explore Opportunities2",
        content:
            "Employ and examine skills analytically to solve issues, shape industries and guide decisions. A dynamic path for continuous and impactful learning.",
        link: "#",
    },
    {
        label: "Data Analysis",
        image: "/career/tab.webp",
        title: "Explore Opportunities3",
        content:
            "Employ and examine skills analytically to solve issues, shape industries and guide decisions. A dynamic path for continuous and impactful learning.",
        link: "#",
    },
    {
        label: "Technology",
        image: "/career/tab.webp",
         title: "Explore Opportunities4",
        content:
            "Employ and examine skills analytically to solve issues, shape industries and guide decisions. A dynamic path for continuous and impactful learning.",
        link: "#",
    },
    {
        label: "Content Writing",
        image: "/career/tab.webp",
        title: "Explore Opportunities5",
        content:
            "Employ and examine skills analytically to solve issues, shape industries and guide decisions. A dynamic path for continuous and impactful learning.",
        link: "#",
    },
    {
        label: "Internships",
        image: "/career/tab.webp",
         title: "Explore Opportunities6",
        content:
            "Employ and examine skills analytically to solve issues, shape industries and guide decisions. A dynamic path for continuous and impactful learning.",
        link: "#",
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
                        <button
                            key={tab.label}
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
                        </button>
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
                       
                         <Link
                                href={TABS[activeIndex].link}
                                className="link-custom"
                            >
                                View Jobs
                                <span className="link-custom-span">
                                    <ChevronRight size={20} />
                                </span>
                            </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrowwithUs;