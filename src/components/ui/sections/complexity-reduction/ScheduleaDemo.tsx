'use client';

import React from 'react';
import Image from 'next/image';

const ScheduleaDemo = () => {

    return (
        <section className="w-6xl mx-auto 2xl:w-7xl px-4 stn-pad-x py-[25px]  md:py-[50px]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                {/* LEFT SIDE */}
                <div className="relative col-span-12 md:col-span-6 overflow-hidden rounded-xl">
                    <Image
                        src="/complexity-reduction/demo.webp" // Replace with your actual image path
                        alt="Schedule Demo"
                        width={800}
                        height={600}
                        className="w-full h-full  object-cover rounded-xl"
                    />

                    <div className="absolute bottom-0  w-full p-3 md:p-4">
                        <div className="p-3 complexity-card">
                            <h2 className="text-3xl md:text-4xl font-semibold text-purple-700 mb-4">
                                Schedule A Demo
                            </h2>
                            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                Struggling with too many SKUs, fragmented sourcing, or complex packaging structures?
                                Let our team walk you through how our Complexity Intelligence Tool simplifies
                                operations, reduces costs, and improves visibility across your supply chain.
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="col-span-12 md:col-span-6 bg-gray-50 rounded-xl p-6 md:p-10 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-1">
                            Our Team will be happy to assist you
                        </h3>
                        <p className="text-sm text-gray-500 mb-6">We are just a text away</p>

                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                                <input
                                    type="tel"
                                    placeholder="Mobile"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>
                            <input
                                type="email"
                                placeholder="Business Email Id"
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                            <textarea
                                placeholder="Mention Your Required Product And Region"
                                className="w-full px-4 py-3 border border-gray-300 rounded-md resize-none h-28 focus:outline-none focus:ring-2 focus:ring-purple-400"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-purple-600 text-white py-3 rounded-md hover:bg-purple-700 transition-all text-center text-base font-medium"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default ScheduleaDemo