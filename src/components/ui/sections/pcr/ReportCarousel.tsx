'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';

const reportData = [
    {
        title: 'Key Process Information',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon9.webp',
    },
    {
        title: 'Utilities Consumption',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon8.webp',
    },
    {
        title: 'Process Flow Diagram',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon7.webp',
    },
    {
        title: 'Capital Cost Analysis',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon6.webp',
    },
    {
        title: 'Implementation Schedule',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon5.webp',
    },
    {
        title: 'Construction Cost Details',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon4.webp',
    },
    {
        title: 'Operating Cost Analysis',
        description: [
            'Consumption of Raw Material',
            'Product Creation',
            'Block Flow Diagram',
            'Description of the Manufacturing Facility',
        ],
        icon: '/pcr-images/icon3.webp',
    },
];

const ReportCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="mb-0">
            <div className="bg-[#23005A] w-full  px-4 stn-pad-x py-[25px] md:py-[50px] relative text-white lg:pt-16">
                <h2 className="text-xl md:text-2xl stn-h2 font-normal mb-6 text-white">Report Inclusions</h2>

                <Swiper
                    modules={[Navigation]}
                    slidesPerView="auto"
                    spaceBetween={20}
                    centeredSlides={false}
                    grabCursor
                    onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                    navigation={{
                        nextEl: '.swiper-next',
                        prevEl: '.swiper-prev',
                    }}
                    className="pb-12 mb-20 md:mb-20"
                >
                    {reportData.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <SwiperSlide key={idx} className="!w-auto">
                                <div
                                    className={`w-[230px] h-[300px] transition-all duration-300 rounded-xl p-6  ${isActive
                                            ? 'bg-white text-black scale-105 shadow-xl z-10'
                                            : 'bg-[#5E41A6]/30 text-white scale-100 opacity-100'
                                        }`}
                                >
                                    <div className="mb-4 flex justify-center">
                                        <img
                                            src={item.icon}
                                            alt={item.title}
                                            className="w-14 h-14 object-contain"
                                        />
                                    </div>
                                    <h3 className={`text-base font-semibold mb-2 ${isActive ? 'text-indigo-700' : 'text-white/90'}`}>
                                        {item.title}
                                    </h3>
                                    <ul className={`text-sm pl-4 space-y-1 list-disc ${isActive ? 'text-gray-700' : 'text-white/80'}`}>
                                        {item.description.map((text, i) => (
                                            <li key={i}>{text}</li>
                                        ))}
                                    </ul>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                {/* Arrows */}
                <div className="absolute bottom-8 md:bottom-10 right-6 flex gap-3 z-20">
                    <button
                        className="swiper-prev bg-white text-black w-10 h-10 rounded-md flex items-center justify-center shadow-md hover:bg-gray-200"
                        aria-label="Previous slide"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>

                    <button
                        className="swiper-next bg-white text-black w-10 h-10 rounded-md flex items-center justify-center shadow-md hover:bg-gray-200"
                        aria-label="Next slide"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </button>

                </div>
            </div>

        </section>
    );
};

export default ReportCarousel;
