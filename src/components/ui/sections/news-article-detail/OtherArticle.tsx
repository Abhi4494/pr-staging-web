"use client";
import React from 'react'
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Dummy blogs data
const blogs = [
    {
        blogBgImage: "/news-article/mob.webp",
        headline: "Keep your customers in the loop with live chat",
    },
    {
        blogBgImage: "/news-article/tab.webp",
        headline: "Keep your customers in the loop with live chat",
    },
    {
        blogBgImage: "/news-article/new.webp",
        headline: "Keep your customers in the loop with live chat",
    },
    {
        blogBgImage: "/news-article/trump.webp",
        headline: "Keep your customers in the loop with live chat",
    },
];

const OtherArticle = () => {
    return (
        <div className="stn-pad-x w-full bg-gray-1 rounded-lg py-8 md:py-12">
            <div className="border border-gray-4 rounded bg-white p-4 md:p-6">
                <div className="flex  flex-col md:flex-row space-y-4 justify-between md:items-center mb-6">
                    <h4 className="text-2xl font-medium md:mb-0">
                        Read Other Blogs In This Category
                    </h4>
                    <div className="flex justify-between items-center gap-3">
                        <button
                            className={`swiper-button-prev-blogs-1 rounded bg-gray-4 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer ${false ? "opacity-20 pointer-events-none" : ""
                                }`}
                        >
                            <ArrowLeft
                                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4 "
                                strokeWidth={1.5}
                            // color={"#7847dc"}
                            />
                        </button>
                        <button
                            className={`swiper-button-next-blogs-1 rounded bg-gray-4 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer ${false ? "opacity-20 pointer-events-none" : ""
                                }`}
                        >
                            <ArrowRight
                                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                                strokeWidth={1.5}
                            // color={"#7847dc"}
                            />
                        </button>
                    </div>
                </div>
                <Swiper
                    spaceBetween={20}
                    slidesPerView={4}
                    navigation={{
                        prevEl: ".swiper-button-prev-blogs-1",
                        nextEl: ".swiper-button-next-blogs-1",
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                        1280: {
                            slidesPerView: 4,
                        },
                    }}
                    modules={[Navigation, Pagination, Autoplay]}
                >
                    {new Array(8)
                        .fill(blogs)
                        .flat()
                        .map((blog, index) => (
                            <SwiperSlide key={index}>
                                <div>
                                    <div className="rounded border border-gray-4">
                                        <Image
                                            src={blog.blogBgImage}
                                            width={500}
                                            height={500}
                                            alt={blog.headline}
                                            className="w-full h-full rounded"
                                        />
                                    </div>
                                    <div className="py-4">
                                        <h5 className="text-lg text-purple-2">{blog.headline}</h5>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                </Swiper>
            </div>

        </div>
    );
};

export default OtherArticle;