"use client";
import React from "react";
import Image from "next/image";

const cards = [
    {
        title: "Category Compass",
        description:
            // "Our team comprises of 200+ analysts with an average experience of over 9 years and related proficiency.",
            "Category Compass presents a structured view of industries, outlining their segments, value chains, and cost influences. It helps you understand how markets behave and where each commodity or supplier fits within the wider landscape.",
        image: "/services/ser-2.webp",
        button: "View More",
    },
    {
        title: "Commodity Compass",
        description:
            // "Our team comprises of 200+ analysts with an average experience of over 9 years and related proficiency.",
            "Commodity Compass offers a clear, research-based profile of every commodity, detailing feedstocks, production routes, cost elements, and market trends. It enables a deeper understanding of pricing drivers and supply dynamics.",
        image: "/services/ser-1.webp",
        button: "View More",
    },
    {
        title: "Supplier Compass ",
        description:
            // "Our team comprises of 200+ analysts with an average experience of over 9 years and related proficiency.",
            "Supplier Compass provides an organised overview of global suppliers, capturing their capabilities, locations, certifications, and product portfolios. It supports informed comparison and selection aligned with technical and commercial needs.",
        image: "/services/ser-1.webp",
        button: "View More",
    },
    {
        title: "Data Analytics & Automation ",
          description:
            // "Our team comprises of 200+ analysts with an average experience of over 9 years and related proficiency.",
            "Our analytics and automation tools structure complex datasets into clear, reliable outputs. By integrating pricing trends, cost components, and operational inputs into synchronised dashboards, they provide timely, organised intelligence without manual effort.",
        image: "/services/ser-1.webp",
        button: "View More",
    },
      {
        title: "Digital Solutions",
          description:
            // "Our team comprises of 200+ analysts with an average experience of over 9 years and related proficiency.",
            "Our digital solutions provide a unified environment for accessing cost models, pricing intelligence, supplier information, and feasibility data. They streamline research workflows, ensure consistency across teams, and make technical and market insights readily accessible through organised, intuitive interfaces built for professional use.",
        image: "/services/ser-1.webp",
        button: "View More",
    },
];

const Services = () => {
    return (
        <section className="stn-pad-x bg-gray-1 py-[25px]">
            <div className="space-y-4 mx-auto">
                {cards.map((card, idx) => {
                    const isEven = idx % 2 === 1;
                    return (
                        <div
                            key={idx}
                            className={`bg-white rounded-xl border border-gray-4 p-4 md:p-6 grid grid-cols-1 md:grid-cols-5 gap-6 items-center ${isEven ? 'place-items-end' : ''}`}>
                            {isEven ? (
                                <>
                                    {/* Image Left */}
                                    <div className="md:col-span-2 flex justify-center order-1 md:order-none">
                                        <div className="flex items-center justify-center overflow-hidden rounded-xl">
                                            <Image
                                                src={card.image}
                                                alt={card.title}
                                                className="rounded-xl max-w-full h-auto"
                                                width={500} // specify width
                                                height={300} // specify height
                                                priority={idx === 0}
                                            />
                                        </div>
                                    </div>
                                    {/* Text Right */}
                                    <div className="md:col-span-3 flex flex-col justify-between order-2 md:order-none h-full">
                                        <div>
                                            <h2 className="text-xl md:text-2xl stn-h2 text-purple-1 font-normal mb-2">
                                                {card.title}
                                            </h2>
                                            <p className="text-black-1 text-base sm:text-lg mb-7 max-w-xl">
                                                {card.description}
                                            </p>
                                        </div>
                                        <button className="bg-purple-1 text-white rounded-xl px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-normal mt-auto w-fit shadow-none hover:bg-purple-2 transition">
                                            {card.button}
                                        </button>

                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* Text Left */}
                                    <div className="md:col-span-3 flex flex-col justify-between h-full order-1">
                                        <div>
                                            <h2 className="text-xl md:text-2xl stn-h2   text-purple-1 font-normal mb-2">
                                                {card.title}
                                            </h2>
                                            <p className="text-black-1 text-base sm:text-lg mb-7 max-w-xl">
                                                {card.description}
                                            </p>
                                        </div>
                                        <button className="bg-purple-1 text-white rounded-xl px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-normal mt-auto w-fit shadow-none hover:bg-purple-2 transition">
                                            {card.button}
                                        </button>

                                    </div>
                                    {/* Image Right */}
                                    <div className="md:col-span-2 flex justify-center order-2">
                                        <div className="flex items-center justify-center overflow-hidden rounded-xl">
                                            <Image
                                                src={card.image}
                                                alt={card.title}
                                                className="rounded-xl max-w-full h-auto"
                                                width={500} // specify width
                                                height={300} // specify height
                                                priority={idx === 0}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Services;
