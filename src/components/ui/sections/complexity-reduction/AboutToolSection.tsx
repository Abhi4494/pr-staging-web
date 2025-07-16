'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const sliderImages = [
    '/complexity-reduction/about-1.webp',
    '/complexity-reduction/about-2.webp',
    '/complexity-reduction/about-3.webp',
];

const AboutToolSection = () => {
    return (
        <section className="relative bg-complexity-reduction new-custom-complextity-caro md:py-[50px] py-[25px] xl:py-[100px] 2xl:pt-[80px] 2xl:pb-[140px] mb-0  px-4 overflow-hidden">
            {/* Swiper background blur effect */}
            <div className="relative xl:top-10 z-10 max-w-7xl 2xl:max-w-full mx-auto flex flex-col xl:flex-row items-center justify-between gap-10">
                {/* Swiper - Left */}
                <div className="w-full xl:w-1/2 relative xl:left-8 xl:top-8">
                    <Swiper
                        spaceBetween={30}
                        loop
                        pagination={{
                            el: '.custom-pagination-new',
                            clickable: true,
                            renderBullet: (index, className) => {
                                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
                            },
                        }}
                        autoplay={{ delay: 4000 }}
                        modules={[Autoplay, Pagination]}
                        className="w-full rounded-xl  swiper-custom relative"
                    >
                        {sliderImages.map((src, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="rounded-xl">
                                    <Image
                                        src={src}
                                        alt={`Slide ${idx + 1}`}
                                        width={800}
                                        height={600}
                                        className="w-full h-auto object-contain"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Pagination */}
                    <div className="w-[20%] sm:w-[20%] md:w-[13%] lg:w-[13%] 2xl:w-[15%] py-2.5">
                        <div className="custom-pagination-new flex items-center justify-center space-x-2 bg-border rounded-full px-2 py-2" />
                    </div>
                </div>

                {/* Text - Right */}
                <div className="w-full xl:w-1/2 xl:absolute xl:right-8 xl:bottom-16  xl:z-20 complexity-card  p-6 md:p-6 2xl:p-12">
                    <h2 className="text-xl md:text-2xl stn-h2 text-purple-1  font-normal  mb-4">About our Tool</h2>
                    <p className="text-base md:text-[17px] 2xl:text-lg leading-relaxed mb-4">
                        Our Complexity Reduction Tool helps organizations uncover hidden inefficiencies across their supply chains by visualizing SKU complexity, material duplication, packaging variation, and supplier fragmentation. By combining automated data integration with advanced scoring models, the tool quantifies the impact of these drivers and supports rationalization strategies that reduce cost, improve process efficiency, and enhance supply resilience.
                    </p>
                    <p className="text-base md:text-[17px] 2xl:text-lg leading-relaxed">
                        Whether you&apos;re managing a high-volume product portfolio, sourcing from multiple suppliers, or optimizing procurement processes, our tool transforms complex data into clear, actionable insights — empowering faster, smarter, and more data-driven decisions across team.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutToolSection;
