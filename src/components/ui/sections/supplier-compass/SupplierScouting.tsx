import React from 'react'
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SupplierScouting = () => {
    return (
        <section className="stn-pad-x py-[25px] md:py-[50px]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10  items-center">
                <div className="col-span-12 xl:col-span-6">
                    <div>
                        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-4">Supplier Scouting</h2>
                        <p className="text-black-1 text-lg mb-6 leading-relaxed">Identify, assess, and onboard high-potential suppliers to expand sourcing options and enhance supply chain resilience.</p>
                        <Link
                            href="/contact-us"
                            aria-label="Get in touch"
                            className="group inline-flex items-center gap-3 rounded-md px-6 py-3 md:px-7 md:py-3.5 bg-purple-1 text-white text-base md:text-lg font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-2"
                        >
                            <span>View More</span>
                            <span className="grid place-items-center h-6 w-6 md:h-7 md:w-7 text-white  transform transition-transform duration-200 group-hover:translate-x-1">
                                <ArrowRight className="h-4 w-4 md:h-6 md:w-6 " />
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="col-span-12 xl:col-span-6">
                    <div className="rounded-xl overflow-hidden">
                        <Image
                            src="/supplier-compass/map.webp"
                            alt="Supplier performance dashboards preview"
                            width={577}
                            height={486}
                            className="h-auto w-full object-cover"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SupplierScouting;