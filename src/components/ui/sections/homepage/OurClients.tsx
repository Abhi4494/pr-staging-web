"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay, FreeMode } from "swiper/modules";
import Image from "next/image";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";

function OurClients() {
  const swiperRef = useRef<SwiperType | null>(null);

  const brandLogos = [
    { src: "/syngenta.webp", alt: "Syngenta" },
    { src: "/upm.webp", alt: "UPM" },
    { src: "/basf.webp", alt: "BASF" },
    { src: "/toyota.webp", alt: "Toyota" },
    { src: "/syngenta.webp", alt: "Syngenta" },
    { src: "/upm.webp", alt: "UPM" },
    { src: "/basf.webp", alt: "BASF" },
    { src: "/toyota.webp", alt: "Toyota" },
    { src: "/syngenta.webp", alt: "Syngenta" },
    { src: "/upm.webp", alt: "UPM" },
    { src: "/basf.webp", alt: "BASF" },
    { src: "/toyota.webp", alt: "Toyota" },
    // { src: "/bmw.webp", alt: "BMW" },
  ];

  return (
    <>
      <section className="our-clients-section mb-0">
        <div className="oc-container">
          <div className="heading-area text-center">
            <h2 className="stn-h2 font-medium text-purple-1 mb-4">
              Our Clients
            </h2>
          </div>
          <div className="clients-bg px-[36px] tab-sm:px-4 md:py-10">
            <div
              className="client-carousel"
              onMouseEnter={() => swiperRef.current?.autoplay.stop()}
              onMouseLeave={() => swiperRef.current?.autoplay.start()}
            >
              <Swiper
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                slidesPerView={2}
                breakpoints={{
                  640: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  1024: { slidesPerView: 5 },
                }}
                freeMode={true}
                loop={true}
                // autoplay={{ delay: 10, disableOnInteraction: false }}
                speed={800}
                modules={[Autoplay, FreeMode]}
                className="flex items-center my-swiper"
              >
                {brandLogos.map((logo, index) => (
                  <SwiperSlide key={index} className="flex! justify-center">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={220}
                      height={60}
                      className="object-contain grayscale hover:grayscale-0 transition duration-300"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OurClients;
