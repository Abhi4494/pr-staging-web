import React from "react";
import { ArrowRight } from "lucide-react";
import Btn from "../../common/Btn";

const Contact = () => {
    return (
        <section className="stn-pad-x w-full bg-white flex flex-col md:gap-5 gap-3 items-center justify-center text-center md:py-[50px] py-[25px]">
            <h2 className="text-3xl md:text-5xl font-semibold text-purple-1">
                Contact Us
            </h2>

            <p className="mt-3 text-base md:text-lg text-black">
                  We&apos; here to help answer any questions about our products and services.
            </p>

            <Btn
                href="/contact-us"
                aria-label="Get in touch"
                pressScale={0.97}
                className="group mt-4 inline-flex items-center gap-3 rounded-md px-6 py-3 md:px-7 md:py-3.5 bg-purple-1 text-white text-base md:text-lg font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-2"
            >
                <span>Get in touch</span>
                <span className="grid place-items-center h-6 w-6 md:h-7 md:w-7 text-white  transform transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4 md:h-6 md:w-6 "/>
                </span>
            </Btn>

        </section>
    );
};

export default Contact;
