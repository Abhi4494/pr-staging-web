// components/WhyProcurementResources.jsx
'use client';

import Image from 'next/image';
import React from 'react';
const features = [
    {
        id: '01',
        title: 'Right People',
        desc: `Procurement Resource's Production Cost Analysis Reports examine costs associated with the industrial production of a specified location-based`,
        img: '/pcr-images/small-image.webp',
    },
    {
        id: '02',
        title: 'Right Methodology',
        desc: `These reports provide in-depth insights into the cost factors influencing the manufacturing of consumer electronics across different regions.`,
        img: '/pcr-images/small-image.webp',
    },
    {
        id: '03',
        title: 'Automotive Industry',
        desc: `The analysis covers production costs in the automotive sector, detailing the financial implications of various components and labor.`,
        img: '/pcr-images/small-image.webp',
    },
    {
        id: '04',
        title: 'Right Support',
        desc: `These reports provide in-depth insights into the cost factors influencing the manufacturing of consumer electronics across different regions.`,
        img: '/pcr-images/small-image.webp',
    },
];

const WhyProcurementResources = () => {
    return (
        <section className="bg-[#f9f9fb] py-[25px] md:py-[50px] px-4 md:px-8">
            <div className="max-w-7xl mx-auto flex flex-col 2xl:w-full 2xl:max-w-none lg:flex-row gap-10 items-center">
                {/* Left image */}
                <div className="w-full lg:w-1/2">
                    <Image
                        src="/pcr-images/image1.webp"
                        width={500}
                        height={500}
                        alt="Procurement Office"
                        className="rounded-lg shadow-md w-full object-cover"
                    />

                    <div className="mt-4">
                        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-2">
                            Why Procurement Resources
                        </h2>
                        <p className="text-base">Explore our features for you</p>
                    </div>
                </div>

                {/* Right content */}
                <div className="w-full lg:w-1/2 space-y-6">
                    {features.map((item) => (
                        <div key={item.id} className="flex items-start gap-4 border-b border-gray-200 pb-6">
                            <div className="text-2xl md:text-3xl main-new-cls  font-medium text-purple-4 min-w-[2rem]">{item.id}</div>
                            <div className="flex-1">
                                <h4 className="text-2xl md:text-3xl font-medium text-purple-4 mb-1">{item.title}</h4>
                                <p className="text-base md:text-lg text-gray-6 leading-relaxed">{item.desc}</p>
                            </div>
                            <img src={item.img} alt={item.title} className="w-20 h-20 object-cover rounded-md" />
                        </div>
                    ))}


                </div>
            </div>
        </section>
    );
};

export default WhyProcurementResources;
