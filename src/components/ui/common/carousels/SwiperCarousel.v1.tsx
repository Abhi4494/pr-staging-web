import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import { SwiperOptions } from "swiper/types";

interface SwiperCarouselProps {
//   spaceBetween: number;
//   slidesPerView: number;
//   // slidesPerGroup={2}
//   breakpoints?:
//     | {
//         [width: number]: SwiperOptions;
//         [ratio: string]: SwiperOptions;
//       }
//     | undefined;
  slides: string[]; // Array of slide content
  autoplayDelay?: number; // Autoplay delay in ms
  showPagination?: boolean; // Show pagination dots
  showNavigation?: boolean; // Show next/prev buttons
}

const SwiperCarousel: React.FC<SwiperCarouselProps> = ({
  slides,
  autoplayDelay = 2500,
  showPagination = true,
  showNavigation = true,
}) => {
  return (
    <div className="relative w-[500px] mx-auto h-80">
      <Swiper
        spaceBetween={10}
        loop={true}
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
        }}
        pagination={showPagination ? { clickable: true } : false}
        navigation={
          showNavigation
            ? { nextEl: ".cswiper-button-next", prevEl: ".cswiper-button-prev" }
            : false
        }
        modules={[Navigation, Pagination, Autoplay]}
      >
        {slides.map((slide, index) => (
          <SwiperSlide
            key={index}
            className="flex items-center justify-center bg-gray-200"
          >
            <div className="text-xl text-center font-semibold">{slide}</div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation buttons */}
      {showNavigation && (
        <>
          <div className="cswiper-button-prev absolute left-2 top-1/2 transform -translate-y-1/2 text-white bg-black rounded-full p-2 cursor-pointer">
            <ChevronLeft />
          </div>
          <div className="cswiper-button-next absolute right-2 top-1/2 transform -translate-y-1/2 text-white bg-black rounded-full p-2 cursor-pointer">
            <ChevronRight />
          </div>
        </>
      )}

      {/* Pagination dots */}
      {showPagination && (
        <div className="swiper-pagination absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
          {/* The Swiper library will automatically populate this */}
        </div>
      )}
    </div>
  );
};

export default SwiperCarousel;
