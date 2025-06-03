"use client";

import "../style.css";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const bannerServices = [
  {
    index: 1,
    name: "cost model",
    img: "/banner-caro-service.webp",
  },
  {
    index: 2,
    name: "cost model",
    img: "/banner-caro-service.webp",
  },
  {
    index: 3,
    name: "cost model",
    img: "/banner-caro-service.webp",
  },
  {
    index: 4,
    name: "cost model",
    img: "/banner-caro-service.webp",
  },
];

function HomePageBanner() {
  return (
    <section className="pr-homepage-banner-section stn-pad-x">
      <div className="banner-wrapper">
        <div className="left-section pb-6">
          <h1 className="stn-banner-heading">
            <span className="block text-purple-500">One Platform</span> Infinite
            Procurement Intelligence
          </h1>
          <p className="opacity-60">
            Explore Our Site of powerful procurement tools to drive smarter
            sourcing and cost management
          </p>
        </div>
        <div className="carousel-section relative">
          {/* Carousel Navigation */}
          <div className="caro-nav-cont md:absolute w-full flex justify-center items-center gap-3 mb-4 tab-sm:mb-10 mob-md:mb-4">
            <button className="swiper-button-prev-custom rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer">
              <ArrowLeft
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
            <span className="text-gray-5">Our Digital Offerings</span>
            <button className="swiper-button-next-custom rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer">
              <ArrowRight
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Carousel */}
          <div className="carousel md:mr-[-36px] mob-sm:pb-4">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                767: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2.9 },
              }}
              navigation={{
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }}
              // pagination={{ clickable: true }}
              pagination={{
                el: ".custom-pagination",
                clickable: true,
                renderBullet: (index, className) => {
                  return `<span class="${className} custom-bullet">${
                    index + 1
                  }</span>`;
                },
              }}
              loop={true}
              // autoplay={{ delay: 2500, disableOnInteraction: false }}
              modules={[Navigation, Pagination, Autoplay]}
              className=""
            >
              {bannerServices.map((item, idx) => {
                return (
                  <SwiperSlide key={idx}>
                    <div className=" rounded-lg md:border border-white/20">
                      <Image
                        alt={item.name}
                        src={item.img}
                        width={500}
                        height={500}
                        className="h-full w-full rounded-lg object-contain"
                      />
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
            <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2 mob-sm:hidden"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePageBanner;
