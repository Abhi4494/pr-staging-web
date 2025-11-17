import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FileDown } from "lucide-react";


const reports = [
    {
        title: "Isopropyl Alcohol Production from Acetone",
        description:
            "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
        oldPrice: "$2499.00 USD",
        newPrice: "$2499.00 USD",
        imageUrl: "/report-sec-img.webp",
    },
    {
        title: "Acetone Production from Isopropyl Alcohol",
        description:
            "Analysis of the Isopropyl Alcohol production cost, ROI, market trends, economic feasibility, and project investment.",
        oldPrice: "$2999.00 USD",
        newPrice: "$2699.00 USD",
        imageUrl: "/report-sec-img.webp",
    },
    {
        title: "Industrial Solvents Production Overview",
        description:
            "Detailed market analysis for industrial solvents, including projections on CAPEX, OPEX, and ROI for the coming years.",
        oldPrice: "$3999.00 USD",
        newPrice: "$3499.00 USD",
        imageUrl: "/report-sec-img.webp",
    },
];


const PcrCards = () => {
    return (
        <section className="md:space-y-8 space-y-4">
            <div className="bg-gray-4 stn-pad-x py-4 leading-12">
                <h2 className="md:text-3xl text-xl font-normal text-purple-2 pl-4 border-l border-dark-purple-1">
                    Production Cost Reports
                </h2>
            </div>
            <div className="stn-pad-x pb-8">
                <div className="flex flex-col md:flex-col gap-8">
                    {reports.map((report, index) => (
                        <div
                            key={index}
                            className="w-full report-gradient rounded-3xl px-4 py-5 md:py-6 md:px-6 flex flex-col md:flex-row items-center gap-6 md:gap-8 shadow-sm"
                        >
                            {/* Image */}
                            <div className="flex-shrink-0 flex items-center justify-center w-[110px] md:w-[130px]">
                                <div className="w-[110px] md:w-[130px]">
                                    <Image
                                        src={report.imageUrl}
                                        alt="Production Cost Report"
                                        width={130}
                                        height={180}
                                        className="w-full h-auto object-contain overflow-hidden"
                                        priority
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex flex-col flex-1 w-full">
                                <div className="text-xl md:text-2xl font-medium text-black mb-2">
                                    <p>{report.title}</p>
                                </div>
                                <div className="text-black-2 text-base leading-relaxed mb-4">
                                    <p>{report.description}</p>
                                </div>
                                <div className="new-report">
                                    <span className="text-sm md:text-base text-purple-1 font-medium select-none">
                                        Basic Report From
                                    </span>
                                </div>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 w-full">
                                    <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5">
                                        <span className="text-sm md:text-base text-trend-down line-through">
                                            {report.oldPrice}
                                        </span>
                                        <span className="text-sm md:text-base text-black font-normal">
                                            {report.newPrice}
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap md:flex-nowrap gap-3 mt-2 md:mt-0">
                                        <Link
                                            href="#"
                                            className="inline-flex items-center px-5 py-2 rounded-xl border border-purple-1 bg-white hover:bg-purple-2 text-purple-1 font-normal text-base hover:text-white transition-all duration-200 group"
                                        >
                                            <FileDown
                                                className="w-5 h-5 mr-2 text-purple-1 group-hover:text-white"
                                                strokeWidth={2}
                                            />
                                            Download Free Sample
                                        </Link>

                                        <Link
                                            href="#"
                                            className="inline-flex items-center justify-center px-8 py-2 rounded-xl bg-purple-1 hover:bg-purple-2 text-white font-normal text-base transition-all duration-200"
                                        >
                                            View More
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PcrCards;