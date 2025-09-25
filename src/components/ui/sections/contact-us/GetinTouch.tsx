"use client";
import React from 'react'
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

const offices = [
    {
        country: "Australia",
        flag: "/contact/au.webp",
        address: "63 Fiona Drive, Tamworth, NSW",
        phone: "+61-448-061-727",
    },

     {
        country: "Philippines",
        flag: "/contact/ph.webp",
        address: "40th Floor, PBCom Tower, 6795 Ayala Avenue Cor V.A Rufino St. Makati City,1226.",
        phone: "+63-287-899-028\n+63-967-048-3306",
    },
    {
        country: "United Kingdom",
        flag: "/contact/uk.webp",
        address: "6 Gardner Place, Becketts Close, Feltham TW14 0BX, Greater London",
        phone: "+44-753-713-2163",
    },
   
    {
        country: "Vietnam",
        flag: "/contact/vn.webp",
        address: "193/26/4 Stno.6, Ward Binh Hung Hoa, Binh Tan District, Ho Chi Minh City",
        phone: "+84-865-399-124",
    },
];

const GetinTouch = () => {
    return (
        <section className="stn-pad-x  md:py-[50px] py-[25px]">
            <h2 className="text-xl md:text-2xl stn-h2 text-purple-1 px-2 font-normal mb-3">Let&apos;s get in touch</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* {left sec}  */}
                <div className="col-span-1">
                    <div className=" w-full flex flex-col justify-between align-center">

                        <div className="border border-gray-4 rounded-xl p-4 w-full">
                            <h3 className="text-xl font-medium main-inter mb-1">Quick Contact</h3>
                            <p className="text-sm text-black-1/60 mb-4">Send us a message</p>
                            <form className="grid gap-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-black-1 text-lg mb-1" htmlFor="name">
                                            Name
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="Full Name"
                                            className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-black-1 text-lg mb-1" htmlFor="email">
                                            E-Mail
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="Enter Your Business email"
                                            className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-black-1 text-lg mb-1" htmlFor="phone">
                                            Phone Number
                                        </label>
                                        <input
                                            id="phone"
                                            type="tel"
                                            placeholder="Your phone number"
                                            className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-black-1 text-lg mb-1" htmlFor="company">
                                            Company Name
                                        </label>
                                        <input
                                            id="company"
                                            type="text"
                                            placeholder="Your Company Name"
                                            className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-black-1 text-lg mb-1" htmlFor="message">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                        rows={4}
                                        placeholder="Mention Your required Product and region"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-purple-1 hover:bg-purple-2 text-white py-2 px-4 rounded-md my-3 font-normal text-lg transition-all"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        <div className="mt-8 border border-gray-4 rounded-xl p-4 w-full space-y-4 bg-white">
                            <div className="flex items-center gap-3 text-black text-base">
                                <span className="inline-flex items-center justify-center bg-gray-1 rounded-md h-8 w-8">
                                    <MapPin size={18} className="text-purple-1" />
                                </span>
                                30 North Gould Street, Sheridan, Wyoming, 82801 (US)
                            </div>
                            <div className="flex items-center gap-3 text-black text-base">
                                <span className="inline-flex items-center justify-center bg-gray-1 rounded-md h-8 w-8">
                                    <MapPin size={18} className="text-purple-1" />
                                </span>
                                Level IV, C 130 Noida, Sector 2, 201301 (India)
                            </div>
                            <div className="flex items-center gap-3 text-black text-base">
                                <span className="inline-flex items-center justify-center bg-gray-1 rounded-md h-8 w-8">
                                    <Phone size={18} className="text-purple-1" />
                                </span>
                                +1-415-325-5166
                            </div>
                            <div className="flex items-center gap-3 text-black text-base">
                                <span className="inline-flex items-center justify-center bg-gray-1 rounded-md h-8 w-8">
                                    <Globe size={18} className="text-purple-1" />
                                </span>
                                <Link
                                    className="hover:underline"
                                    href="https://www.procurementresource.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    www.procurementresource.com
                                </Link>
                            </div>
                            <div className="flex items-center gap-3 text-black text-base break-all">
                                <span className="inline-flex items-center justify-center bg-gray-1 rounded-md h-8 w-8">
                                    <Mail size={18} className="text-purple-1" />
                                </span>
                                <Link
                                    className="hover:underline"
                                    href="mailto:sales@procurementresource.com"
                                >
                                    sales@procurementresource.com
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                {/* right sec */}
                <div className="col-span-1 flex flex-col justify-between align-center">
                    {/* Map Image - update the src to your actual map image path */}
                    <div className="w-full bg-white rounded-xl border border-gray-4  p-4  mb-3">
                        <Image
                            src="/contact/map.webp"
                            alt="World Map"
                            width={600}
                            height={250}
                            layout="responsive"
                            className="rounded-md object-contain"
                            priority
                        />
                    </div>

                    <h3 className="text-xl md:text-2xl stn-h2 text-purple-1 px-2 font-normal mb-3">Our Offices</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {offices.map((office) => (
                            <div
                                key={office.country}
                                className="bg-gray-1 rounded-xl p-3 shadow flex flex-col gap-2"
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <Image
                                        src={office.flag}
                                        alt={`${office.country} Flag`}
                                        width={22}
                                        height={16}
                                        className="rounded-sm"
                                    />
                                    <span className="font-medium text-base text-black-1">{office.country}</span>
                                </div>
                                <div className="text-gray-black-1 flex gap-2 items-center">
                                    <span className="inline-flex items-center justify-center bg-white rounded-md h-8 w-8 mt-1 self-start">
                                        <MapPin size={18} className="text-purple-1 w-30" />
                                    </span>
                                    <span className="w-100 text-[13px]">{office.address}</span>
                                </div>
                                <div className="flex  gap-2 text-purple-1 text-[13px] items-center">
                                    <span className="inline-flex items-center justify-center bg-white rounded-md h-8 w-8 self-start">
                                        <Phone size={18} className="text-purple-1" />
                                    </span>
                                    <span className="whitespace-pre-line text-black-1">{office.phone}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default GetinTouch;