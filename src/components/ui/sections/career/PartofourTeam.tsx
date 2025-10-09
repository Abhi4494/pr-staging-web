import React from 'react'
import Link from "next/link";
import { ChevronRight } from "lucide-react";


const PartofourTeam = () => {
    return (
        <section className="stn-pad-x become-part md:py-[50px] py-[25px]" id="apply-now">
            <h2 className="text-xl md:text-2xl stn-h2 font-normal text-white mb-6">Become a Part of Our Team</h2>
            <p className="mb-6 xl:mb-14 text-white text-base md:text-lg text-justify leading-relaxed">We are proud to be a Great Place to Work Certified!</p>
            <div className="xl:max-xl w-full">
                <h3 className="text-2xl md:text-4xl font-medium text-white mb-6 leading-relaxed">Lets Craft Our
                  <br />  Future Together</h3>
            </div>

            <Link
                href="/explore-opportunities"
                className="link-custom new-text"
            >
                Apply Now
                <span className="link-custom-span">
                    <ChevronRight size={20} />
                </span>
            </Link>
        </section>
    );
};

export default PartofourTeam;