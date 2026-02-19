"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type BannerService = {
  index: number;
  name: string;
  img: string;
  url: string;
};

type Props = {
  bannerServices: BannerService[];
};

export default function HomePageBannerSwiper({ bannerServices }: Props) {
  const [swiperReady, setSwiperReady] = useState(false);

  return (
    <Swiper
      onInit={() => {
        setTimeout(() => setSwiperReady(true), 300);
      }}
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
      modules={[Navigation, Pagination]}
    >
      {bannerServices.map((item, idx) => (
        <SwiperSlide key={idx}>
          {item.img && (
            <Link
              href={item.url}
              className={`block relative w-full rounded-lg md:border border-white/20 aspect-[431/216] ${
                !swiperReady ? "max-w-[431px] max-h-[216px]" : ""
              }`}
            >
              <Image
                alt={item.name}
                src={item.img}
                fill
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 384px, 384px"
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                quality={75}
                className="w-full h-full rounded-lg object-cover"
              />
            </Link>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
