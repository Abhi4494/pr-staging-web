"use client";
import React from 'react'
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import Image from "next/image";

const offices = [
    {
        country: "Australia",
        flag: "/flags/au.png",
        address: "63 Fiona Drive, Tamworth, NSW",
        phone: "+61-448-061-727",
    },
    {
        country: "United Kingdom",
        flag: "/flags/gb.png",
        address: "6 Gardner Place, Becketts Close, Feltham TW14 0BX, Greater London",
        phone: "+44-753-713-2163",
    },
    {
        country: "Philippines",
        flag: "/flags/ph.png",
        address: "40th Floor, PBCom Tower, 6795 Ayala Avenue Cor V.A Rufino St. Makati City,1226.",
        phone: "+63-287-899-028\n+63-967-048-3306",
    },
    {
        country: "Vietnam",
        flag: "/flags/vn.png",
        address: "193/26/4 Stno.6, Ward Binh Hung Hoa, Binh Tan District, Ho Chi Minh City",
        phone: "+84-865-399-124",
    },
];

const GetinTouch = () => {
    return (
        <section className="stn-pad-x bg-gray-1 md:py-[50px] py-[25px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* {left sec}  */}
                <div className="col-span-1">
                    <div className="bg-white shadow-md rounded-xl p-6 md:max-w-lg w-full mx-auto">
                        <h2 className="text-2xl font-semibold text-purple-600 mb-2">Let's get in touch</h2>
                        <p className="text-sm text-gray-600 mb-6">Send us a message</p>
                        <form className="grid gap-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="border rounded-md py-2 px-3 bg-gray-50 focus:outline-purple-500"
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Enter Your Business email"
                                    className="border rounded-md py-2 px-3 bg-gray-50 focus:outline-purple-500"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="tel"
                                    placeholder="Your phone number"
                                    className="border rounded-md py-2 px-3 bg-gray-50 focus:outline-purple-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Your Company Name"
                                    className="border rounded-md py-2 px-3 bg-gray-50 focus:outline-purple-500"
                                />
                            </div>
                            <textarea
                                className="border rounded-md py-2 px-3 bg-gray-50 focus:outline-purple-500"
                                rows={4}
                                placeholder="Mention Your required Product and region"
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg mt-2 font-medium text-lg transition-all"
                            >
                                Send Message
                            </button>
                        </form>
                        <div className="mt-8 space-y-3">
                            <div className="flex items-center gap-2 text-gray-700 text-sm">
                                <MapPin size={16} className="text-purple-600" />
                                30 North Gould Street, Sheridan, Wyoming, 82801 (US)
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm">
                                <MapPin size={16} className="text-purple-600" />
                                Level IV, C 130 Noida, Sector 2, 201301 (India)
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm">
                                <Phone size={16} className="text-purple-600" />
                                +1-415-325-5166
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm">
                                <Globe size={16} className="text-purple-600" />
                                www.procurementresource.com
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm break-all">
                                <Mail size={16} className="text-purple-600" />
                                sales@procurementresource.com
                            </div>
                        </div>
                    </div>
                </div>
                {/* right sec */}
                <div className="col-span-1">
                    <div className="p-4">
                        {/* Map Image - update the src to your actual map image path */}
                        <div className="w-full bg-white rounded-xl shadow p-3 mb-6">
                            <Image
                                src="/map.png"
                                alt="World Map"
                                width={600}
                                height={250}
                                layout="responsive"
                                className="rounded-md object-contain"
                                priority
                            />
                        </div>

                        <h2 className="text-2xl font-semibold text-purple-600 mb-6">Our Offices</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {offices.map((office) => (
                                <div
                                    key={office.country}
                                    className="bg-white rounded-xl p-4 shadow flex flex-col gap-2"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <Image
                                            src={office.flag}
                                            alt={`${office.country} Flag`}
                                            width={24}
                                            height={18}
                                            className="rounded-sm"
                                        />
                                        <span className="font-medium text-gray-700">{office.country}</span>
                                    </div>
                                    <div className="text-gray-600 text-sm flex gap-2 items-start">
                                        <span className="mt-1">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-4 w-4 text-purple-500 inline"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 20l-5.447-2.724A2 2 0 013 15.382V7.618a2 2 0 011.053-1.753L9 3"
                                                />
                                            </svg>
                                        </span>
                                        <span>{office.address}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-purple-600 text-sm">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 text-purple-500"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                d="M3 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm0 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2zm6 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2zm6-12a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5a2 2 0 012-2h2z" />
                                        </svg>
                                        <span className="whitespace-pre-line">{office.phone}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default GetinTouch;