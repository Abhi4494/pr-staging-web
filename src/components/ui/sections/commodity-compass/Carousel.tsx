"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay, FreeMode } from "swiper/modules";
import React from "react";
import Image from "next/image";
import ToolTip from "../../common/tooltips/v1/TooltipV1";

type Props = {
  swiperClassName?: string;
  carouselData: {
    id: number;
    type: string;
    imageUrl: string;
    altText:string;
    text: string;
  }[];
};

function CustomCarousel({ swiperClassName, carouselData }: Props) {

  return (
    <>
      <div className="category-compass-carousel">
        <Swiper
        spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 4.5 },
          }}
          freeMode={true}
          loop={true}
          allowTouchMove={false}
          speed={800}
          modules={[ Autoplay,FreeMode]}
          className={`flex items-center my-swiper ${swiperClassName ?? ""}`}
        >
          {carouselData.map((data, index) => {
            const {imageUrl, altText, text} = data;
            return (
              <SwiperSlide key={index} className="flex! justify-center">
                {/* `w-full` (2026-05-27) — the SwiperSlide is `flex
                    justify-center`, and this inner card was previously
                    NOT widthed (no w-full). Under justify-center a flex
                    item sizes to its content's intrinsic width, so each
                    card shrank to fit its `<p>` text — "Chemicals" gave
                    a narrow card while "Energy, Metals and Minerals"
                    gave a wide one. The Image's `w-full` then inherited
                    that uneven card width, breaking the visual rhythm
                    of the carousel (user report 2026-05-27 — screenshot
                    of production /commodity-compass).
                    Forcing `w-full` here makes every card occupy the
                    full slide width Swiper computes from `slidesPerView`
                    (4.5 on lg → ~22.2% per slide), so every image is
                    the same width across all slides.
                    OLD className (preserved per repo rule "never delete
                    old code"):
                    className="group text-white bg-white/10 rounded-lg p-2 space-y-2 h-full" */}
                <div className="group w-full text-white bg-white/10 rounded-lg p-2 space-y-2 h-full">
                  <div className="h-[150px]">
                    <Image
                      src={imageUrl}
                      alt={altText}
                      width={500}
                      height={500}
                      className="w-full h-full object-cover transition duration-300"
                    />
                  </div>
                  <div className="relative">
                    <p className="text-gray-5 line-clamp-1">{text}</p>
                    <ToolTip
                      customClass="z-1 translate-x-0! left-0!"
                      tipClass="translate-x-0! left-2!"
                      placement="top"
                      label={`${text}`}
                    />
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
}

export default CustomCarousel;
