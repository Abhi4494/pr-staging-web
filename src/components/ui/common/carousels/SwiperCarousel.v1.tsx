import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { Swiper, SwiperProps, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination } from "swiper/modules";
// import { Autoplay } from "swiper/modules";
import "swiper/css/autoplay";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Children } from "@/types";
// import { SwiperOptions } from "swiper/types";

interface SwiperCarouselProps extends SwiperProps {
  showNavigation?: boolean; // Show next/prev buttons
  children?: Children;
  slideClassName?: string;
}

const SwiperCarousel: React.FC<SwiperCarouselProps> = ({
  showNavigation = true,
  children,
  slideClassName,
  ...swiperProps
}) => {
  //   const length = React.Children.count(children);

  if (!children) return;

  return (
    <>
      <Swiper {...swiperProps}>
        {React.Children.map(children, (child, index) => {
          return (
            <SwiperSlide key={index} className={`${slideClassName ?? ""}`}>
              {child}
            </SwiperSlide>
          );
        })}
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
      {
        <div className="swiper-pagination absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
          {/* The Swiper library will automatically populate this */}
        </div>
      }
    </>
  );
};

export default SwiperCarousel;

// autoplay={{
//   delay: autoplayDelay,
//   disableOnInteraction: false,
// }}
// pagination={showPagination ? { clickable: true } : false}
// navigation={
//   showNavigation
//     ? { nextEl: ".cswiper-button-next", prevEl: ".cswiper-button-prev" }
//     : false
// }
// modules={[Navigation, Pagination, Autoplay]}

// {slides.map((slide, index) => (
//     <SwiperSlide
//     key={index}
//     className="flex items-center justify-center bg-gray-200"
//     >
//     <div className="text-xl text-center font-semibold">{slide}</div>
//   </SwiperSlide>
// ))}
