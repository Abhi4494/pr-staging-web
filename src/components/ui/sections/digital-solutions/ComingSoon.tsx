import React from 'react';
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const ComingSoon = () => {
    return (
        <section className="stn-pad-x pb-[25px] md:pb-[50px]">
            <h2 className="text-xl md:text-2xl stn-h1 font-normal text-purple-1 mb-4">
                Coming Soon
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Card 1 */}
                <div className="bg-white rounded-xl  shadow-[1px_2px_4px_0_#EBEFFF] p-6  hover:shadow-xl transition-all flex flex-col justify-between">
                    <h3 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                        Supplier Risk
                    </h3>
                    <p className="text-black-1 text-base md:text-lg mb-8 leading-relaxed">
                        Equip your team with our Risk Management Toolkit that assesses potential supply chain risks across various dimensions, including geopolitical, financial, and environmental factors. Proactively identify vulnerabilities and ensure business continuity with strategic risk mitigation plans.
                    </p>
                    <Link href="/contact-us" className="flex items-center gap-1 text-purple-2 text-lg font-medium group w-max border-b border-bg-purple-2 pb-1 mt-auto">
                        Contact Us
                        <span className="inline-flex bg-purple-2 rounded-xs text-white  transition-transform duration-300 group-hover:translate-x-2">
                            <ChevronRight size={19} />
                        </span>
                    </Link>
                </div>
                {/* Card 2 */}
                <div className="bg-white rounded-xl  shadow-[1px_2px_4px_0_#EBEFFF] p-6  hover:shadow-xl transition-all flex flex-col justify-between">
                    <h3 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                        Supplier Database
                    </h3>
                    <p className="text-black-1 text-base md:text-lg mb-8 leading-relaxed">
                        Access a central repository of market insights and forecasts that cover emerging trends, competitive landscapes, and economic indicators. Our hub provides tailored reports and analytics, enabling businesses to make strategic decisions based on real-time market data and expert analyses.
                    </p>
                    <Link href="/contact-us" className="flex items-center gap-1 text-purple-2 text-lg font-medium group w-max border-b border-bg-purple-2 pb-1 mt-auto">
                        Contact Us
                        <span className="inline-flex bg-purple-2 rounded-xs text-white  transition-transform duration-300 group-hover:translate-x-2">
                            <ChevronRight size={19} />
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ComingSoon;
