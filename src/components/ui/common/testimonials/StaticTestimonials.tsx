"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
// import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";
import { Testimonial } from "../../sections/homepage/TestimonialCarousel";
import NoSearchResults from "../defaults/NoSearchResults";

type Props = {
  testimonials: Testimonial[];
  className?: string;
  containerClassName?: string;
};

const StaticTestimonial = ({
  className = "",
  testimonials,
  containerClassName = "",
}: Props) => {
  const style = {
    boxShadow: "4px 8px 12px 4px rgba(238, 238, 238, 0.57)",
  };

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  if (!testimonials || testimonials.length === 0) return <div></div>;

  const showTestimonials = testimonials && testimonials.length > 0;

  return (
    <section
      className={`relative testimonial-section-complex mb-0 ${className}`}
    >
      <div className={`relative z-1 testimonial-container stn-pad-x ${containerClassName}`}>
        <div className="">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
            <div className="mob-sm:self-start">
              <p className="hidden! mb-1 font-medium text-lg text-black-1 flex items-center gap-[10px]">
                <span className="w-6 h-[2px] bg-black-1"></span>
                <span className="uppercase">TESTIMONIAL</span>
              </p>
              <h2 className="stn-h2 font-medium text-purple-1">
                What They Say About Us
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                aria-label="Previous testimonial"
                disabled={isBeginning}
                className="swiper-button-prev-custom-complex bg-purple-1 hover:bg-purple-700 text-white p-2 disabled-class"
              >
                <ArrowLeft
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </button>
              <button
                aria-label="Next testimonial"
                disabled={isEnd}
                className="swiper-button-next-custom-complex bg-purple-1 hover:bg-purple-700 text-white p-2 disabled-class"
              >
                <ArrowRight
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>

          {/* Swiper Carousel */}
          {showTestimonials ? (
            <Swiper
              onSlideChange={handleSlideChange}
              onInit={handleSlideChange}
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 1.8 },
                1024: { slidesPerView: 2 },
                1280: { slidesPerView: 2.8 },
              }}
              navigation={{
                nextEl: ".swiper-button-next-custom-complex",
                prevEl: ".swiper-button-prev-custom-complex",
              }}
              pagination={{
                el: ".custom-pagination-complex",
                clickable: true,
                renderBullet: (index, className) => {
                  return `<span class="${className} custom-bullet w-[30px]! rounded-[80px]!">${
                    index + 1
                  }</span>`;
                },
              }}
              modules={[Navigation, Pagination]}
              className=""
            >
              {testimonials.map((t: Testimonial, i) => (
                <SwiperSlide key={i} className="h-auto! flex items-stretch">
                  <div
                    style={style}
                    className="h-full flex flex-col gap-4 md:gap-6 bg-white p-3 md:p-6 rounded-lg border border-gray-4"
                  >
                    <p className="flex-1 text-black-2 2xl:text-lg leading-relaxed">{`"${t.message}"`}</p>
                    <div className="flex gap-4 mob-md:flex-wrap">
                      <Image
                        src={t.image}
                        alt={t.name}
                        width={76}
                        height={76}
                        className="object-cover"
                      />
                      <div className="">
                        <p className="font-medium text-lg text-black-1">
                          {t.name}
                        </p>
                        <p className="text-sm text-black-2">{t.role}</p>
                      </div>
                      <div className="hidden ml-auto text-test-date text-md mob-md:h-0 mob-md:-translate-y-4 whitespace-nowrap">
                        {t.date}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              <div className="custom-pagination-complex mt-4 md:mt-6 flex justify-center gap-1"></div>
            </Swiper>
          ) : (
            <div className="p-10 text-center text-gray-500  border border-gray-5">
              {/* No Tesminials Available!!! */}
              <NoSearchResults
                className="justify-center items-center"
                placeholder="Error Loading Tesminials!!!"
              />
            </div>
          )}
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <Image
          src={"/homepage/testi-abs.webp"}
          alt="testimonial bg style"
          width={500}
          height={500}
          className="w-full h-full object-contain object-left"
        />
      </div>
    </section>
  );
};

export default StaticTestimonial;
