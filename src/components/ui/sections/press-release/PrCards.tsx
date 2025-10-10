import React from 'react'
import Image from "next/image";
import { Mail } from "lucide-react";

const cardData = [
  {
    image: "/press-release/book.webp",
    title: "Procurement Resource&apos;s New Integrated Facilities Management Industry Intelligence Report (2022) &ndash; Analyses the Key Sourcing Strategies&quot; Demand Indicators&quot; Price Drivers&quot; and Supplier Assessment",
    content: "According to a new report by Procurement Resource titled&quot; &lsquo;Global Integrated Facilities Management Industry Report: Analysis and Forecast 2022&ndash;2027&apos;&quot; the global integrated facilities management market attained a value of about USD 55.1 billion in 2021. The industry is further expected to grow at a CAGR of over 13.36% in the forecast period of 2022&ndash;2027 to reach a value of USD 116.5 billion by 2027.",
    link: "#",
    badge: "Email Delivery"
  },
  {
    image: "/press-release/book.webp",
    title: "Industry Insights: Market Trends &amp; Strategic Planning 2022&ndash;2027",
    content: "This report provides data-driven insights into the market growth&quot; strategies&quot; and supply chain dynamics for the facilities management sector.",
    link: "#",
    badge: "Email Delivery"
  },
  {
    image: "/press-release/book.webp",
    title: "Tech Report: Smart Facility Solutions Analysis",
    content: "An in-depth look at technological advancements&quot; adoption rates&quot; and forecasted growth for smart facilities and integrated management systems.",
    link: "#",
    badge: "Email Delivery"
  },
  {
    image: "/press-release/book.webp",
    title: "Annual Procurement Survey 2023: Key Drivers and Risks",
    content: "Explore leading factors driving procurement strategy&quot; risk zones&quot; and solutions in multi-national facilities management for 2023.",
    link: "#",
    badge: "Email Delivery"
  },
  {
    image: "/press-release/book.webp",
    title: "Supplier Benchmark Report: Comparative Analysis 2022&ndash;2027",
    content: "Detailed supply chain benchmarking including supplier assessment&quot; price trends&quot; and efficiency metrics spanning 2022&ndash;2027.",
    link: "#",
    badge: "Email Delivery"
  }
];

const PrCards = () => {
    return (
        <section className="stn-pad-x py-[25px] md:py-[50px] bg-gray-1">
            <div className="flex flex-col gap-4">
                {cardData.map((card, idx) => (
                    <div
                        key={idx}
                        className="bg-white rounded-2xl shadow-sm border border-black/1 p-5 flex flex-col md:flex-row items-center gap-4 h-full"
                    >
                        {/* Image Left */}
                        <div className="flex-shrink-0">
                            <Image
                                src={card.image}
                                alt="Report Cover"
                                width={206}
                                height={200}
                                className="rounded-lg object-cover"
                                style={{ minWidth: 80 }}
                                priority={idx === 0}
                            />
                        </div>

                        {/* Content Right */}
                        <div className="flex flex-col flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                                <Mail size={18} className="text-purple-1" />
                                <span className="text-purple-1 text-xs font-semibold">
                                    {card.badge}
                                </span>
                            </div>
                            <h2 className="text-black-1 main-inter font-medium leading-normal text-lg mb-2">
                                {card.title}
                            </h2>

                            <span className="block border-t my-1 border-gray-4"></span>

                            <p className="text-black-2 text-base leading-relaxed my-2 flex-grow">
                                {card.content}
                            </p>
                            <a
                                href={card.link}
                                className="mt-2 px-3 py-2 rounded-lg bg-purple-1 hover:bg-purple-2 text-white text-sm font-normal transition w-fit"
                            >
                                Read More
                            </a>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
};

export default PrCards;