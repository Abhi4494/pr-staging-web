"use client";
import { CommodityNewsletterImage } from "@/interfaces";
import React from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/autoplay";
import "swiper/css";
import "swiper/css/pagination";
import ImageComp from "../../common/defaults/ImageComp";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";

interface Props {
  altText?: string;
  imageUrls?: CommodityNewsletterImage[];
}

function NewsLetterCaro({ altText, imageUrls }: Props) {
  const shouldShowCarousel = isArrayValidAndNotEmpty(imageUrls);

  if (!shouldShowCarousel) return null;

  console.log("Rendering Carousel with images:", imageUrls);        

  return (
    <div className="lg:sticky top-0 ">
      <Swiper
        spaceBetween={10}
        slidesPerView={1.5}
        breakpoints={{
          0: {
            slidesPerView: 1.5,
          },
          768: {
            slidesPerView: 2.5,
          },
          1024: {
            slidesPerView: 1,
          },
          1280: {
            slidesPerView: 1.5,
          },
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          el: ".custom-pagination-newsletter-images",
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className} w-8! h-2! 2xl:h-2.5! rounded-lg! transition-colors duration-300"></span>`;
          },
        }}
        modules={[Pagination, Autoplay]}
      >
        {imageUrls?.map((image, idx) => {
          return (
            <SwiperSlide key={idx}>
              <ImageComp
                src={`${image.image_path}`}
                alt={`${altText} Slide ${idx + 1}`}
                // className="w-full h-auto rounded"
                customImageClassName="rounded-xl"
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div className="custom-pagination-newsletter-images flex justify-center gap-2 mt-6">
        {/* The Swiper library will automatically populate this */}
      </div>
    </div>
  );
}

export default NewsLetterCaro;
