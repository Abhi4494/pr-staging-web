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
import Link from "next/link";
// import { useState } from "react";

const bannerServices = [
  {
    index: 1,
    name: "Complexity Reduction",
    img: "/homepage/complexity-reduction.webp",
    url: "/complexity-reduction",
    // img: "/banner-caro-service.webp",
  },
  {
    index: 2,
    name: "Cost Model",
    img: "/homepage/cost-model.webp",
    url: "/should-cost-model",
    // img: "/banner-caro-service.webp",
  },
  {
    index: 3,
    name: "Procure 360",
    img: "/homepage/procure-360.webp",
    url: "/procure-360",
    // img: "/banner-caro-service.webp",
  },
  {
    index: 4,
    name: "Sourcing Compass",
    img: "/homepage/sourcing-compass.webp",
    url: "/sourcing-compass",
    // img: "/banner-caro-service.webp",
  },
  {
    index: 5,
    name: "Spend Analytics",
    img: "/homepage/spend-analytics.webp",
    url: "/spend-analytics",
    // img: "/banner-caro-service.webp",
  },
  // {
  //   index: 6,
  //   name: "Sustainability",
  //   img: "/homepage/sustainability.webp",
  //   // img: "/banner-caro-service.webp",
  // },
];

function HomePageBanner() {
  // const [isBeggining, setIsBeginning] = useState(false);
  // const [isEnd, setIsEnd] = useState(false);
// pr-homepage-banner-section 
  return (
    <section className="pr-homepage-banner-section relative stn-pad-x mb-5">
      <Image
        src="/homepage-banner.webp"
        alt="Banner background"
        fill
        fetchPriority="high"
        priority // ← replaces fetchPriority="high" in layout
        quality={75} // ← reduces the 239KB → ~96KB
        className="object-cover -z-10"
        sizes="100vw"
      />
      <div className="banner-wrapper">
        <div className="left-section pb-6">
          <h1 className="var-banner-heading leading-tight! font-body">
            <span className="block text-purple-header-span-1">
              One Platform for
            </span>{" "}
            End-to-End Procurement Intelligence
          </h1>
          <p className="opacity-60 pt-2">
            Costing insights, sourcing data, and market intelligence—all in one
            place to power smarter procurement decisions.
          </p>
        </div>
        <div className="carousel-section relative">
          {/* Carousel Navigation */}
          <div className="caro-nav-cont md:absolute w-full flex justify-center items-center gap-3 mb-4 tab-sm:mb-10 mob-md:mb-4">
            <button
              className={`swiper-button-prev-custom-1 rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer ${
                false ? "opacity-20 pointer-events-none" : ""
              }`}
            >
              <ArrowLeft
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
            <span className="text-gray-5">Our Digital Offerings</span>
            <button
              className={`swiper-button-next-custom-1 rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer ${
                false ? "opacity-20 pointer-events-none" : ""
              }`}
            >
              <ArrowRight
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Carousel */}
          <div
            className={`carousel md:mr-[-36px] mob-sm:pb-4 `} //latest min-[1933px]:h-auto 2xl:h-[262px] xl:h-[241px] md:h-[200px] h-[213px] mob-xs:h-[161px] //old desk-xl:h-auto xl:max-h-[262px] md:h-[200px] h-[213px] mob-xs:h-[161px]
          >
            <Swiper
              // onSwiper={(swiper) => {
              //   // setIsBeginning(swiper.isBeginning);
              //   // setIsEnd(swiper.isEnd);
              // }}
              // onSlideChange={(swiper) => {
              //   // setIsBeginning(swiper.isBeginning);
              //   // const length = swiper.slides.length;
              //   // if (length - 3 === swiper.activeIndex) setIsEnd(true);
              //   // else setIsEnd(false);
              // }}
              loop={true}
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                767: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2.9 },
              }}
              navigation={{
                prevEl: ".swiper-button-prev-custom-1",
                nextEl: ".swiper-button-next-custom-1",
              }}
              modules={[Navigation, Pagination, Autoplay]}
              className=""
            >
              {bannerServices.map((item, idx) => {
                // const length = bannerServices.length;
                return (
                  <SwiperSlide key={idx}>
                    {item.img && (
                      <Link
                        href={item.url}
                        className="block relative w-full rounded-lg md:border border-white/20 aspect-[431/216]"
                      >
                        <Image
                          alt={item.name}
                          src={item.img}
                          fill
                          // Carousel shows 2.9 slides at 1024px+, 2 at 768px+, 1 below
                          // Max carousel width is ~60% of viewport, so each slide:
                          // 1920px: 60% * 1/2.9 ≈ 400px | 1280px: ≈ 265px | 768px: 50% * 1/2 ≈ 192px
                          sizes="(min-width: 1024px) 430px, (min-width: 768px) 384px, 100vw"
                          priority={idx === 0}
                          loading={idx === 0 ? "eager" : "lazy"}
                          quality={75}
                          className="w-full h-full rounded-lg object-cover"
                        />
                      </Link>
                    )}
                  </SwiperSlide>
                );
              })}
              {/* <SwiperSlide className="tab-sm:hidden!"></SwiperSlide>
              <SwiperSlide className="tab-sm:hidden!"></SwiperSlide> */}
            </Swiper>
            <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2 mob-sm:hidden"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePageBanner;
