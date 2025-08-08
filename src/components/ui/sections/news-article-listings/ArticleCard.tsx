"use client";

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock,  Share2 } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import NewsCards from './NewsCards';
import NewsList from './NewsList';


const data = [
    {
        id: 1,
        image: "/news-article/caro.webp",
        title: 'Gold prices have been recently rising amid slipping dollar value and global market instability',
    },
    {
        id: 2,
        image: "/news-article/caro.webp",
        title: "Gold prices 2 have been recently rising amid slipping dollar value and global market instability",
    },
    {
        id: 3,
        image: "/news-article/caro.webp",
        title: 'Gold prices 3 have been recently rising amid slipping dollar value and global market instability',
    },
    {
        id: 4,
        image: "/news-article/caro.webp",
        title: 'Gold prices 4 have been recently rising amid slipping dollar value and global market instability',
    },
];

const ArticleCard = () => {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [, setActiveIndex] = useState(1);

    return (
        <section className="stn-pad-x py-[25px] md:py-[50px] space-y bg-gray-1 text-white">
            <div className="flex xl:flex-row flex-col bg-white  p-4 gap-6 rounded-lg mb-6 ">
                {/* {left-- row} */}
                <div className="xl:w-1/2  w-full">

                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        navigation={false}
                        slidesPerView={1}
                        spaceBetween={20}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}

                        pagination={{
                            el: ".custom-pagination-news",
                            clickable: true,
                            renderBullet: (index, className) => {
                                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
                            },
                        }}
                        loop={true}
                        onSwiper={(swiper) => {
                            setTimeout(() => {
                                if (
                                    swiper.params.navigation &&
                                    typeof swiper.params.navigation !== 'boolean'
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
                                slidesPerView: 1,
                            },
                            1024: {
                                slidesPerView: 1,
                            },
                        }}
                        className="relative"
                    >
                        {data.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="overflow-hidden relative h-full">

                                    <div className="relative w-full h-[506px] overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            layout="fill"
                                            objectFit="cover"
                                            className="rounded-md"
                                        />

                                        <div className=" article-in-market  top-0 p-6 left-0 transform -translate-y-0 z-40 flex justify-between items-center w-full ">
                                            <div className="flex items-center gap-2 bg-black/50 p-2 rounded-lg">
                                                <Clock className="w-4 h-4 text-white" />
                                                <span className="block text-sm"> Sep 15, 2024</span>
                                            </div>

                                            <div>
                                                <div className="">
                                                    <div className="custom-pagination-news flex items-center justify-center space-x-2  rounded-full px-2 py-2" />
                                                </div>
                                            </div>

                                        </div>

                                        <div className="absolute left-0 bottom-0 p-6">
                                            <h2 className="text-white md:text-2xl text-lg leading-relaxed font-medium">
                                                {item.title}
                                            </h2>
                                        </div>

                                        {/* Custom Navigation Controls */}
                                        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-40 flex justify-between w-full">
                                            {/* Previous Slide Button */}
                                            <button
                                                ref={prevRef}
                                                className="bg-white text-purple-1 hover:bg-purple-2 hover:text-white p-2 transition"
                                                aria-label="Previous Slide"
                                            >
                                                <ChevronLeft className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
                                            </button>

                                            {/* Next Slide Button */}
                                            <button
                                                ref={nextRef}
                                                className="bg-white text-purple-1 hover:bg-purple-2 hover:text-white p-2 transition"
                                                aria-label="Next Slide"
                                            >
                                                <ChevronRight className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* { right-row ==} */}
                <div className="xl:w-1/2 w-full space-y-7">
                    {/* { right-row card-1 ==} */}
                    <div className="flex lg:flex-row flex-col bg-white  gap-6 rounded-lg">
                        <div className="flex items-center md:flex-row lg:flex-row flex-col gap-4">
                            <div className="lg:w-1/2 md:w-1/2 w-full">
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-gray-6" />
                                            <span className="text-gray-6">Sep 15, 2024</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Share2 className="w-4 h-4 text-gray-6" />
                                            <span className="text-gray-6 cursor-pointer">Share</span>
                                        </div>

                                    </div>

                                    <div className='border-b border-gray-2'>

                                    </div>

                                    <p className="text-black-2 text-base leading-relaxed">
                                        Secretary of State Antony J.Blinken on Friday canceled a weekend trip to Beijing after a Chinese spy balloon was sighted above the Rocky Mountain state of Montana, igniting a frenzy of media coveragehe United States.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/2 md:w-1/2 w-full">
                                <div className="relative h-64 w-full rounded-md overflow-hidden">
                                    <Image
                                        src="/news-article/side-1.webp" // Replace with your image path
                                        alt="Spy Balloon Crisis"
                                        layout="fill"
                                        objectFit="cover"
                                        className="rounded-md"
                                    />
                                    <div className="absolute top-2  right-3 p-1 flex items-center gap-1 bg-black/10 text-white text-sm rounded backdrop-blur-[4.90px]">
                                        <Clock className="w-4 h-4 text-light-purple" />
                                        <span>Sep 15, 2024</span>
                                    </div>
                                    <div className="absolute bottom-0 left-0 p-4  w-full">
                                        <h3 className="text-white font-semibold text-lg leading-snug">
                                            Furor Over Chinese Spy Balloon Leads to a Diplomatic Crisis
                                        </h3>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* { right-row card-2 ==} */}

                    <div className="flex lg:flex-row  flex-col bg-white  gap-6 rounded-lg">
                        <div className="flex items-center md:flex-row lg:flex-row flex-col gap-4">


                            <div className="md:w-4/10 w-full">
                                <div className="relative h-55 w-full rounded-md overflow-hidden">
                                    <Image
                                        src="/news-article/side-2.webp" // Replace with your image path
                                        alt="Spy Balloon Crisis"
                                        layout="fill"
                                        objectFit="cover"
                                        className="rounded-md"
                                    />

                                </div>

                            </div>

                            <div className="md:w-6/10 w-full">
                                <div className="flex flex-col  gap-2">
                                    <div className="flex items-center justify-between text-sm">

                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-gray-6" />
                                            <span className="text-gray-6">Sep 15, 2024</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Share2 className="w-4 h-4 text-gray-6" />
                                            <span className="text-gray-6 cursor-pointer">Share</span>
                                        </div>


                                    </div>
                                    <div className='border-b border-gray-2'></div>
                                    <div>
                                        <h3 className="lg:text-xl text-purple-3 font-semibold text-lg">More Airports to Use Greener Glide Approach to Landing</h3>
                                        <p className="text-black-2 text-base leading-relaxed">
                                            Secretary of State Antony J. Blinken on Friday canceled a weekend trip to Beijing after a
                                            Chinese spy balloon was sighted above the Rocky Mountain state of Montana, igniting a frenzy
                                            of media coverage.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <NewsCards />
            <NewsList/>
        </section>
    );
};

export default ArticleCard;
