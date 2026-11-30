import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const reports = [
    {
        id: 1,
        image: '/report-center/report-center-1.webp',
        showDiscount: true,
    },
    {
        id: 2,
        image: '/report-center/report-center-3.webp',
        showDiscount: false,
    },
    {
        id: 3,
        image: '/report-center/report-center-1.webp',
        showDiscount: true,
    },
];

const title =
    'Indium Acetate Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights';

const description =
    'Indium Acetate Manufacturing Plant Project Report thoroughly focuses on every detail that encompasses the cost of manufacturing. Our extensive cost model...';

const price = 3499.0;

const McrCards = () => {
    return (
        <section className="mb-0 md:space-y-8 space-y-4">
            <div className="bg-gray-4 stn-pad-x py-4 leading-12">
                <h2 className="md:text-3xl text-xl font-normal text-purple-2 pl-4 border-l border-dark-purple-1">
                    Manufacturing Plant Project Reports
                </h2>
            </div>

            <div className="w-full stn-pad-x grid grid-cols-1 pb-8 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {reports.map((report, idx) => (
                    <div
                        key={report.id}
                        className="mcr-card-image-bg rounded-xl p-4 border border-gray-4  hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col"
                    >
                        <div className="relative w-full aspect-[2/1] flex items-center justify-center">
                            {/* Badges */}
                            <div className="absolute left-3 top-3 flex gap-2 z-10">
                                <span className="bg-blue-2 text-white text-xs font-medium px-2 py-1 rounded-sm  select-none">
                                    Email Delivery
                                </span>
                            </div>
                            {report.showDiscount && (
                                <span className="absolute right-3 top-3 bg-trend-down text-white text-xs font-medium px-2 py-1 rounded-sm select-none z-10">
                                    10% Off
                                </span>
                            )}
                            {/* Image */}
                            <Image
                                src={report.image}
                                alt="Business Report"
                                fill
                                className="object-cover overflow-hidden rounded-md"
                                priority={idx === 0}
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                        {/* Card content */}
                        <div className="flex flex-col flex-1  pt-4">
                            <div className="flex items-center gap-1 w-60 bg-gray-1 p-2 mb-2">
                                <span className="text-purple-1 font-medium text-[15px]">Starting From</span>
                                <span className="text-purple-1 font-medium text-[15px]">Price: $ {price.toFixed(2)}</span>
                            </div>
                            <div className="text-lg font-medium leading-relaxed text-black mb-2">
                               <p> {title}</p>
                            </div>
                            <div className="text-black-2 text-base leafing-relaxed mb-4 flex-1 line-clamp-3">
                               <p> {description}</p>
                            </div>
                            <Link
                                href="#"
                                className="group text-purple-2 font-medium text-base flex items-center hover:underline gap-1 mt-auto"
                            >
                                Read More
                                <ArrowRight className="ml-1 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default McrCards;