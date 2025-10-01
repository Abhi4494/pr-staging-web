import React from 'react';
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const Overview = () => {
    return (
        <section className="stn-pad-x py-[25px] md:py-[50px] max-w-6xl mx-auto">
            {/* for mobile view */}
            <div className="mobile-view-only mb-10 xl:hidden block">
                <div className="relative flex flex-col  md:items-center gap-6">
                    <div className="w-full">
                        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                            Overview
                        </h2>
                        <p className="text-black-1 text-base leading-relaxed text-justify  mb-2">
                            Discover the possibilities and opportunities that our cohesive work environment will offer you,
                            where personal development and career growth are just not merely encouraged but celebrated.
                        </p>
                    </div>
                    {/* Main image with blue overlay for desktop */}
                    <div className="mx-auto w-full h-[200px] md:h-[400px] rounded-2xl z-10 relative mb-4 md:mb-0 flex-shrink-0">
                        <Image
                            src="/career/side.webp"
                            alt="Rapid Growth"
                            fill
                            className="object-cover w-full h-full"
                            priority
                        />

                        {/* Section title */}

                    </div>

                    {/* Floating card, overlays desktop, below image on mobile */}
                    <div className=" bg-white rounded-2xl shadow-lg p-6 md:p-8  w-full">
                        <h3 className=" text-2xl md:text-3xl font-medium mb-3 text-black-1">
                            Our Rapid Growth and Team Expansion
                        </h3>
                        <p className="text-black-1 leading-relaxed text-justify text-base  mb-6">
                            Having over 380 members today from just 112 in 2020, we witness a 50% annual growth,
                            showcasing our diverse community and team achievements in a dynamic environment.
                        </p>
                        <Link
                            href="/careers"
                            className="inline-flex items-center gap-1 text-purple-1 group hover:underline text-base md:text-lg"
                        >
                            Get To Know Us
                            <span className="transition-transform bg-purple-1 px-0.5 py-0.5 rounded-xs text-white  duration-300 group-hover:translate-x-1.5">
                                <ChevronRight size={20} />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="overview-container space-y-10 lg:space-y-28">
                {/* Card + Image block */}
                <div className="relative flex flex-col md:flex-row-reverse md:items-center gap-6 d-none xl:block">
                    {/* Main image with blue overlay for desktop */}
                    <div className="mx-auto w-full h-[320px] md:h-[600px] rounded-2xl z-10 relative mb-4 md:mb-0 flex-shrink-0">
                        <Image
                            src="/career/side.webp"
                            alt="Rapid Growth"
                            fill
                            className="w-full h-full"
                            priority
                        />

                        {/* Section title */}
                        <div className="max-w-xl">
                            <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                                Overview
                            </h2>
                            <p className="text-black-1 text-base text-justify mb-7 max-w-3xl">
                                Discover the possibilities and opportunities that our cohesive work environment will offer you,
                                where personal development and career growth are just not merely encouraged but celebrated.
                            </p>
                        </div>

                        {/* Floating card, overlays desktop, below image on mobile */}
                        <div className="absolute left-16 top-60 z-20 bg-white rounded-2xl shadow-lg p-6 md:p-8 md:-ml-24 md:my-auto w-full md:w-[50%]">
                            <h3 className="font-serif text-2xl md:text-3xl font-medium mb-3 text-black-1">
                                Our Rapid Growth and Team Expansion
                            </h3>
                            <p className="text-black-1 leading-relaxed text-justify text-base  mb-6">
                                Having over 380 members today from just 112 in 2020, we witness a 50% annual growth,
                                showcasing our diverse community and team achievements in a dynamic environment.
                            </p>
                            <Link
                                href="/careers"
                                className="link-custom"
                            >
                                Get To Know Us
                                <span className="link-custom-span">
                                    <ChevronRight size={20} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="leadership-section">
                    <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                        Leadership
                    </h2>
                    <p className="text-black-1 text-base md:text-lg  mb-8 leading-relaxed text-justify">
                        Professionals with years of expertise and innovative minds committed at guiding clients through the evolving market research environment.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Image Block */}
                        <div className="col-span-1 overflow-hidden">
                            <Image
                                src="/career/right.webp"
                                alt="Leadership"
                                width={600}
                                height={370}
                                className="object-cover w-full h-full"
                                priority
                            />
                        </div>
                        {/* Text Block */}
                        <div className="col-span-1 flex flex-col justify-center h-full">
                            <h3 className="text-2xl md:text-3xl font-medium mb-4 text-black-1">
                                Developing a Force That is Reckoned With
                            </h3>
                            <p className="text-black-1 text-base  text-justify mb-7">
                                With the help of dedicated leaders, driving our company becomes easy along with fostering a friendly working environment and inspiring the team members to deliver unmatched market research solutions.
                            </p>
                            <Link
                                href="/careers"
                                className="link-custom"
                            >
                                Letter From CEO
                                <span className="link-custom-span">
                                    <ChevronRight size={20} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Overview;
