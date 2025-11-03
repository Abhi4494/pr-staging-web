'use client';

import React from 'react';
import Image from 'next/image';

interface IndusGintProps {
  headingText?: string;
}

const IndusGint = ({ headingText = "Looking for Tailored Solution ? Contact Us" }: IndusGintProps) => {
  return (
        <section className="mx-auto 2xl:max-w-7xl px-4 stn-pad-x pb-[25px] md:pb-[50px]">
            <h2 className="stn-h2 font-normal! text-purple-1 text-center md:mb-8 mb-6">{headingText}</h2>
            <div className="flex flex-col md:flex-row gap-6 items-stretch">

                
                {/* LEFT SIDE */}
                <div className="relative w-full md:w-1/2  border-1 border-gray-4 rounded-xl overflow-hidden min-h-[300px] sm:min-h-[auto] md:min-h-[auto]">
                    <Image
                        src="/complexity-reduction/demo.webp"
                        alt="Schedule Demo"
                        fill
                        className="object-cover rounded-xl"
                        priority
                    />

                    {/* <div className="absolute bottom-0 w-full p-3 md:p-4">
                        <div className="p-3 complexity-demo  rounded-md">
                            <h2 className="stn-h2 text-purple-1 mb-4">
                                Schedule A Demo
                            </h2>
                            <p className="text-[15px] md:text-[17px] 2xl:text-lg leading-relaxed">
                                Struggling with too many SKUs, fragmented sourcing, or complex packaging structures?
                                Let our team walk you through how our Complexity Intelligence Tool simplifies
                                operations, reduces costs, and improves visibility across your supply chain.
                            </p>
                        </div>
                    </div> */}
                </div>

                {/* RIGHT SIDE */}
                <div className="w-full md:w-1/2 bg-gray-1 border-1 border-gray-4 rounded-xl p-4 md:p-5 flex flex-col justify-between">
                    <div>
                        <p className="text-md md:text-xl font-semibold text-black-1 mb-1">
                            Our Team will be happy to assist you
                        </p>
                        <p className="text-sm text-black-1 opacity-[0.6] mb-6">We are just a text away</p>

                        <form className="space-y-4">
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="w-full md:w-1/2">
                                    <label className="block mb-1 text-black-1 text-base font-normal">Name</label>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
                                    />
                                </div>
                                <div className="w-full md:w-1/2">
                                    <label className="block mb-1 text-black-1 text-base font-normal">Contact Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Mobile"
                                        className="w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block mb-1 text-black-1 text-base font-normal">E-Mail</label>
                                <input
                                    type="email"
                                    placeholder="Business Email Id"
                                    className="w-full px-4 py-3 bg-white border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-1 text-black-1 text-base font-normal">Message</label>
                                <textarea
                                    placeholder="Mention Your Required Product And Region"
                                    className="w-full px-4 py-3 bg-white border-1 border-gray-4 rounded-md resize-none h-28 focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-purple-1 text-white py-3 rounded-md hover:bg-purple-2 transition-all text-center text-base font-normal"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndusGint