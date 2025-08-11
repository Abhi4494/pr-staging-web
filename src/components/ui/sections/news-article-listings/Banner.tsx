"use client";
import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
import type { Swiper as SwiperType } from 'swiper';
import type { SwiperRef } from 'swiper/react';

const Banner = () => {
    const swiperRef = useRef<SwiperRef | null>(null);
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

    // Define the buttons for the swiper slides.
    const buttons = [
        "All",
        "Chemicals",
        "Food and Beverages",
        "Healthcare",
        "Flavours and Fragrances",
        "Agriculture",
        "Packaging",
        "Energy, Metals and Minerals",
        "Industrial Specialties",
        "Water Treatment",
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    // Handle the click for the previous button.
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);

    // Function to navigate to a specific slide based on index
    function goToSlide(index: number): void {
        if (swiperInstance) {
            swiperInstance.slideTo(index);
        }
    }

    // This function will handle the prev and next buttons.
    function goToPreviousSlide() {
        if (swiperInstance) {
            swiperInstance.slidePrev();
        }
    }

    function goToNextSlide() {
        if (swiperInstance) {
            swiperInstance.slideNext();
        }
    }
    useEffect(() => {
        // Ensure that swiper instance is properly initialized
        if (swiperRef.current && swiperRef.current.swiper) {
            setSwiperInstance(swiperRef.current.swiper);
        }
    }, []);

    return (
        <section className="news-banner-main bg-top-center bg-cover bg-no-repeat stn-pad-x py-[25px] md:py-[50px] space-y text-white">
            <div className="lg:mb-10 mb-4">
                <div className="mx-auto flex  flex-col md:flex-row justify-between items-center">
                    <h1 className="stn-h1">News and Articles</h1>

                    <div className="flex w-full justify-center md:justify-normal rounded-xl flex-wrap p-1 max-w-lg bg-black/10">
                        <input
                            type="text"
                            placeholder="Search for Headlines"
                            className="flex-grow px-4 py-3  rounded-l-lg text-base text-white placeholder-white focus:outline-none"
                        />
                        <button className="bg-white/20 px-8 py-3 mt-3 md:mt-0 rounded-xl text-white font-medium hover:bg-white hover:text-purple-1  transition-all" >
                            Search
                        </button>
                    </div>
                </div>

                <div>
                    {/* BreadCrumbs Component */}
                    <BreadCrumbs className="py-2">
                        <BreadCrumb href={"/"} name="Home" />
                        <BreadCrumb name="News and Articles" isCurrent={true} />
                    </BreadCrumbs>
                </div>
            </div>

            <div className="swiper-effect">
                    <div className="max-w-7xl mx-auto">
                        {/* Custom Pagination with Arrow Icons */}
                        <div className="flex items-center  space-x-4 mb-4">
                            <button
                                 ref={prevRef}
                                 onClick={goToPreviousSlide}
                                 className="p-3 bg-white/20 text-white rounded-md transition-colors duration-200 hover:bg-white/20" aria-label="Previous Slide"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <button
                                 ref={nextRef}
                                 onClick={goToNextSlide}
                                 className="p-3 bg-white/20 text-white rounded-md transition-colors duration-200 hover:bg-white/20" aria-label="Next Slide"
                            >
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Swiper Container */}
                        <div className="swiper-effect">
                            <Swiper
                                modules={[Navigation, Autoplay]}
                                ref={swiperRef}
                                onSwiper={(swiper) => {
                                    setSwiperInstance(swiper);
                                }}
                                onSlideChange={(swiper) => {
                                    setActiveIndex(swiper.realIndex);
                                }}
                                spaceBetween={10}
                                // slidesPerView={2}
                                breakpoints={{
                                    640: {
                                        slidesPerView: 1,
                                        // spaceBetween: 10,
                                    },
                                    768: {
                                        slidesPerView: 2,
                                        // spaceBetween: 10,
                                    },
                                    1024: {
                                        slidesPerView: 5,
                                        spaceBetween: 10,
                                    },
                                }}
                                loop={false}
                                autoplay={true}
                                pagination={false}
                                navigation={false}
                            >
                                {buttons.map((buttonText, index) => (
                                    <SwiperSlide key={index}>
                                        <button
                                            onClick={() => goToSlide(index)}
                                            className={`flex items-center justify-center w-[245px] px-2 py-3 rounded-lg text-base font-normal transition-colors duration-300 ${activeIndex === index
                                                    ? "bg-white text-purple-2"
                                                    : "bg-black/10 text-white hover:bg-black/20"
                                                }`}
                                        >
                                            {buttonText}
                                        </button>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
            </div>
        </section>
    );
};

export default Banner;
