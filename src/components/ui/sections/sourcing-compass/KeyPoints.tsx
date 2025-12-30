"use client";
import { MoveLeft, MoveRight } from "lucide-react";
import { useState } from "react";
import {
  // Autoplay,
  Navigation,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

function KeyPoints() {
  const keyPoints = [
    {
      id: 1,
      title: "Tariff Matrix",
      description:
        "Instantly compare tariffs across all origin & destination country combinations.",
    },
    {
      id: 2,
      title: "Landed Cost Benchmarking",
      description:
        "Get a comprehensive breakdown of total landed cost into tariffs, freight, logistics, port handling charges, etc.",
    },
    {
      id: 3,
      title: "My Dashboard",
      description:
        "View all your sourcing scenarios in one centralized space for easy access and comparison.",
    },
    {
      id: 4,
      title: "Assumptions & Methodology",
      description:
        "View underlying assumptions behind different elements of the tool.",
    },
    {
      id: 5,
      title: "News & Latest Developments",
      description:
        "Get latest updates on tariff, sea freight and logistics.",
    },
    {
      id: 6,
      title: "Analytics",
      description:
        "Analyze the true cost drivers behind your landed cost.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <section>
        <div className="py-[25px] md:py-[50px] stn-pad-x sourcing-compass-key">
          <div className="flex justify-between mb-12">
            <h2 className="stn-h2 text-white">Key Points of Our Procure 360</h2>
            <div className="relative flex items-center justify-center gap-4">
              <div className="key-button-prev bg-white p-3 rounded cursor-pointer">
                <MoveLeft className="text-purple-1 size-4" />
              </div>
              <div className="key-button-next bg-white p-3 rounded cursor-pointer">
                <MoveRight className="text-purple-1 size-4" />
              </div>
            </div>
          </div>
          <div className="">
            <Swiper
              spaceBetween={15}
              slidesPerView={1}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2.2 },
                1024: { slidesPerView: 3.2 },
                1280: { slidesPerView: 4.2 },
              }}
              navigation={{
                nextEl: ".key-button-next",
                prevEl: ".key-button-prev",
              }}
              loop={true}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              modules={[Navigation]}
              className="w-full"
            >
              {keyPoints.map((point, index) => {
                const isActive = activeIndex === index;

                return (
                  <SwiperSlide key={index}>
                    <div
                      className={`min-h-[250px] px-3 py-6 divide-y-1 divide-white/20 text-white  ${
                        isActive
                          ? "sourcing-compass-key-active-caro"
                          : "sourcing-compass-key-caro"
                      }`}
                    >
                      <p
                        className={`pb-4 ${
                          isActive
                            ? "text-light-purple text-2xl font-bold"
                            : "text-lg font-medium"
                        }`}
                      >
                        {point.title}
                      </p>
                      <p className="pt-4">{point.description}</p>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </section>
    </>
  );
}

export default KeyPoints;
