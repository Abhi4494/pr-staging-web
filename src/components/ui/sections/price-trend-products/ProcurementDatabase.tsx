'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const data = [
    {
        id: 1,
        image: '/price-trend-products/assistance-from-experts.webp',
        title: 'Assistance from Experts',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
    {
        id: 2,
        image: '/price-trend-products/client-satisfaction.webp',
        title: "Client's Satisfaction",
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
    {
        id: 3,
       image: '/price-trend-products/assured-quality.webp',
        title: 'Assured Collaboration',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
    {
        id: 4,
        image: '/price-trend-products/client-satisfaction.webp',
        title: 'Global Insights',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
];

const ProcurementDatabase = () => {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(1);

    return (
        <section className="stn-pad-x md:py-14 xl:pr-0! py-8">
            <h2 className="stn-h2 text-purple-1 mb-6 md:mb-8">
                Why Procurement Database
            </h2>

            <Swiper
               modules={[Navigation, Pagination, Autoplay]}
                navigation={false}
                slidesPerView={1}
                spaceBetween={20}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                loop={true}
                onSwiper={(swiper) => {
                    setTimeout(() => {
                        if (
                            swiper?.params?.navigation &&
                            typeof swiper?.params?.navigation !== 'boolean'
                        ) {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                            swiper.navigation.init();
                            swiper.navigation.update();
                        }
                    });
                }}
                onSlideChange={(swiper) =>
                    setActiveIndex((swiper.realIndex % data.length) + 1)
                }
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 2.4,
                    },
                }}
                className="relative"
            >
                {data.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="overflow-hidden relative  p-2 h-full">
                            <div className="relative w-full h-[300px]  overflow-hidden mb-3">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-md"
                                />

                                <div className="absolute left-0 bottom-0 w-[70%] md:w-[75%] bg-white rounded-tr-2xl pr-6 py-2">
                                    <h3 className="text-purple-1 md:text-3xl text-lg  font-medium">
                                        {item.title}
                                    </h3>
                                </div>
                            </div>

                            <p className="text-base text-black-1 text-justify leading-relaxed line-clamp-4">
                                {item.content}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}

                {/* Custom Navigation Controls */}
                <div className="flex justify-center items-center gap-4 mt-6">
                    <button
                        ref={prevRef}
                        className="flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 p-2 transition"
                        aria-label="Previous Slide"
                    >
                        <ArrowLeft className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                    </button>

                    <span className="text-base w-auto lg:w-[2%] block text-black-2 font-medium">
                        {activeIndex}/{data.length}
                    </span>

                    <button
                        ref={nextRef}
                        className="flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 p-2 transition"
                        aria-label="Next Slide"
                    >
                        <ArrowRight className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                    </button>
                </div>

            </Swiper>
        </section>
    );
};

export default ProcurementDatabase;
