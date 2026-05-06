"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";
import React, { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { fetchClientLogos } from "@/lib/common/api";
import { ClientLogos } from "../pcr/OurClientsPcr";
import OurClientsSkeleton from "./skeletons/OurClientsSkeleton";

// 2026-05-06 — V3-port (homepage SSR/Suspense pass).
// Optional `initialLogos` lets ServerSections.tsx pre-fetch the client
// logo list on the server and pass them down — when supplied the
// useEffect fetch below short-circuits.
type OurClientsProps = {
  initialLogos?: ClientLogos[];
};

function OurClients({ initialLogos }: OurClientsProps = {}) {
  const swiperRef = useRef<SwiperType | null>(null);

  const [clientLogos, setClientLogos] = React.useState<ClientLogos[]>(
    initialLogos ?? [],
  );
  // No loading flicker when the server already supplied logos.
  const [isLoading, setIsLoading] = React.useState(!initialLogos);

  React.useEffect(() => {
    // Skip client-side fetch when server already provided data — single
    // source of truth, prevents double-fetch + brief skeleton flash.
    if (initialLogos !== undefined) return;

    async function loadClientsLogos() {
      setIsLoading(true);
      const response = await fetchClientLogos();
      if (response.statusCode === 200) {
        setClientLogos(response.data);
      } else {
        setClientLogos([]);
      }
      setIsLoading(false);
    }

    loadClientsLogos();
  }, [initialLogos]);

  // Show skeleton while loading
  if (isLoading) {
    return (
      <div>
        <OurClientsSkeleton />
      </div>
    );
  }

  // Hide section if no data
  if (!clientLogos || clientLogos.length === 0) {
    return null;
  }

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
                {clientLogos.map((client, index) => (
                  <SwiperSlide key={index} className="">
                    <div className="flex items-center justify-center h-[163px] p-6">
                      <Image
                        // src={logo.src ?logo.src: "/no_image_available.jpg"}
                        // alt={logo.alt}
                        src={client.Image || "/no_image_available.jpg"}
                        alt={client.Name || "Client Logo"}
                        width={500}
                        height={500}
                        // width={220}
                        // height={60}
                        className="w-full h-full object-contain grayscale hover:grayscale-0 transition duration-300"
                      />
                    </div>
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

// const brandLogos = [
//   { src: "/syngenta.webp", alt: "Syngenta" },
//   { src: "/upm.webp", alt: "UPM" },
//   { src: "/basf.webp", alt: "BASF" },
//   { src: "/toyota.webp", alt: "Toyota" },
//   { src: "/syngenta.webp", alt: "Syngenta" },
//   { src: "/upm.webp", alt: "UPM" },
//   { src: "/basf.webp", alt: "BASF" },
//   { src: "/toyota.webp", alt: "Toyota" },
//   { src: "/syngenta.webp", alt: "Syngenta" },
//   { src: "/upm.webp", alt: "UPM" },
//   { src: "/basf.webp", alt: "BASF" },
//   { src: "/toyota.webp", alt: "Toyota" },
//   // { src: "/bmw.webp", alt: "BMW" },
// ];
