import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const linkHref = "/explore-opportunities";
const linkLabel = "Search Jobs";

const Banner = () => {

    return (
        <section className="mb-0 ">
            <div className="career-banner-main bg-top-center bg-cover relative bg-no-repeat">
                <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
                    <div>
                        <h1 className="stn-h1">Discover Your Potential</h1>
                        <p className="max-w-2xl leading-7 my-3 md:my-4">
                            Join us to unlock opportunities&#33; Start or advance your career with our team&#39;s support, resources, and guidance. Make an impact and let&#39;s grow together&#33;

                        </p>
                    </div>
                    <div>
                        <BreadCrumbs className="py-2">
                            <BreadCrumb href={"/"} name="Home" />
                            <BreadCrumb name="Career" isCurrent={true} />
                        </BreadCrumbs>
                    </div>

                    <Link href={linkHref} className="flex items-center gap-3 text-white text-base font-medium group w-max mt-2  py-1">
                        {linkLabel}
                        <span className="inline-flex bg-purple-1 px-0.5 py-0.5 rounded-xs text-white transition-transform duration-300 group-hover:translate-x-2">
                            <ChevronRight size={21} />
                        </span>
                    </Link>

                </div>
            </div>
            <div className="career-strip">
                <div className="stn-pad-x text-center bottom-0 career-strip py-8 w-full">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-0 text-center">
                        <Link href="#overview" className="flex justify-center items-center text-white text-lg font-normal gap-2 transition group hover:underline">
                            Overview
                            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                        </Link>
                        <Link href="#leadership" className="flex justify-center items-center text-white text-lg font-normal gap-2 transition group hover:underline">
                            Leadership
                            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                        </Link>
                        <Link href="explore-opportunities" className="flex justify-center items-center text-white text-lg font-normal gap-2 transition group hover:underline">
                            Explore Opportunities
                            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                        </Link>
                        <Link href="#apply-now" className="flex justify-center items-center text-white text-lg font-normal gap-2 transition group hover:underline">
                            Apply Now
                            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;

