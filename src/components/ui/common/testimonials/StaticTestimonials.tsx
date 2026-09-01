"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
// import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";
import { Testimonial } from "../../sections/homepage/TestimonialCarousel";
import Btn from "../Btn";
// 2026-05-07 — Earlier today this imported TestimonialCarouselSkeleton
// (cross-folder common→sections) for use as the skeleton-until-init
// fallback. Reverted same day: that skeleton has its own heading-area
// + pagination-area baked in (correct for its other consumer,
// TestimonialCarousel data-fetch loading), but inside this component
// the parent already renders the real "What They Say About Us"
// heading + nav buttons just above the swap area — so reusing it
// produced (a) a duplicate heading visual during init and (b) a
// ~152 px height overshoot that translated directly into a CLS
// jump on swap. The replacement is an inline cards-only skeleton
// (no heading, no pagination) sized per breakpoint to match real-
// swiper heights measured on the local dev server — see the JSX
// inside the `showTestimonials ? …` ternary below. The previous
// import line is preserved as a comment for one-line rollback if
// the inline approach ever stops working.
// import TestimonialCarouselSkeleton from "../../sections/homepage/skeletons/TestimonialCarouselSkeleton";
import NoSearchResults from "../defaults/NoSearchResults";

type Props = {
  testimonials: Testimonial[];
  className?: string;
  containerClassName?: string;
};

const StaticTestimonial = ({
  className = "",
  testimonials,
  containerClassName = "",
}: Props) => {
  const style = {
    boxShadow: "4px 8px 12px 4px rgba(238, 238, 238, 0.57)",
  };

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  // 2026-05-07 — Option 4 (skeleton-until-init). Flips to true once
  // Swiper has finished instantiating — at that point slide widths
  // are written, so revealing the swiper does not surface the pre-
  // init full-width-stacked state. See JSX below for how this state
  // gates absolute-positioning vs. in-flow rendering.
  const [swiperReady, setSwiperReady] = useState(false);

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  if (!testimonials || testimonials.length === 0) return <div></div>;

  const showTestimonials = testimonials && testimonials.length > 0;

  return (
    <section
      className={`relative testimonial-section-complex mb-0 ${className}`}
    >
      <div className={`relative z-1 testimonial-container stn-pad-x ${containerClassName}`}>
        <div className="">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
            <div className="mob-sm:self-start">
              <p className="hidden! mb-1 font-medium text-lg text-black-1 flex items-center gap-[10px]">
                <span className="w-6 h-[2px] bg-black-1"></span>
                <span className="uppercase">TESTIMONIAL</span>
              </p>
              <h2 className="stn-h2 font-medium text-purple-1">
                What They Say About Us
              </h2>
            </div>

            <div className="flex gap-2">
              <Btn
                aria-label="Previous testimonial"
                disabled={isBeginning}
                pressScale={0.9}
                className="swiper-button-prev-custom-complex bg-purple-1 hover:bg-purple-700 text-white p-2 disabled-class"
              >
                <ArrowLeft
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </Btn>
              <Btn
                aria-label="Next testimonial"
                disabled={isEnd}
                pressScale={0.9}
                className="swiper-button-next-custom-complex bg-purple-1 hover:bg-purple-700 text-white p-2 disabled-class"
              >
                <ArrowRight
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </Btn>
            </div>
          </div>

          {/* Swiper Carousel */}
          {showTestimonials ? (
            // 2026-05-07 — Option 4 (skeleton-until-init):
            //   • Wrap the Swiper in a `relative` parent so the
            //     absolute-positioned Swiper container below has a
            //     positioned ancestor to anchor to.
            //   • Render the skeleton in normal flow when
            //     !swiperReady — its height defines the wrapper's
            //     height while the Swiper is out of flow.
            //   • Render the Swiper always (so it can mount, measure
            //     container width, and fire `onSwiper`) — but
            //     position absolute + opacity-0 + pointer-events-none
            //     while !swiperReady so it does NOT contribute to
            //     layout height and cannot catch focus/clicks.
            //   • `aria-hidden` keeps it out of the AT tree during
            //     init.
            //   • Caveat: brief duplicate-heading visual during init
            //     because TestimonialCarouselSkeleton has its own
            //     heading skeleton. Acceptable for a ~50-200ms
            //     window; refine in a follow-up if it bothers users.
            <div className="relative">
              {/* 2026-05-07 — Inline cards-only skeleton (replacement
                  for the previous `<TestimonialCarouselSkeleton />`
                  reuse). Sized per breakpoint to match real-swiper
                  heights measured on the local dev server:
                    <md  : real ≈ 469 → min-h-[470px]
                    md   : real ≈ 419 → md:min-h-[420px]
                    lg   : real ≈ 341 → lg:min-h-[340px]
                    xl   : real ≈ 393 (1280) / 367 (1366) → xl:min-h-[380px]
                           (compromise across the xl band)
                    2xl  : real ≈ 335 → 2xl:min-h-[335px]
                  Card visibility tracks real swiper's `slidesPerView`
                  (1 / 1.8 / 2 / 2.8 across breakpoints) so the
                  skeleton renders 1 / 2 / 2 / 3 cards in 1 row at
                  each band — total skeleton height equals tallest
                  card in the row, keeping skeleton↔swiper height
                  delta within ~5-15 px at every common viewport.
                  No heading/pagination inside this skeleton: the
                  parent already renders the real heading + nav
                  buttons just above this region, and the real
                  swiper has its own pagination inside it. */}
              {!swiperReady && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`rounded-lg border border-gray-4 bg-white animate-pulse min-h-[470px] md:min-h-[420px] lg:min-h-[340px] xl:min-h-[380px] 2xl:min-h-[335px] ${
                        i === 1
                          ? ""
                          : i === 2
                            ? "hidden md:block"
                            : "hidden xl:block"
                      }`}
                    />
                  ))}
                </div>
              )}
              <div
                style={
                  swiperReady
                    ? undefined
                    : {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        opacity: 0,
                        pointerEvents: "none",
                      }
                }
                aria-hidden={!swiperReady}
              >
                <Swiper
                  // 2026-05-07 — Option 4. Fires after Swiper is
                  // instantiated and slide widths are calculated;
                  // safe to reveal the carousel at that point.
                  onSwiper={() => setSwiperReady(true)}
                  onSlideChange={handleSlideChange}
                  onInit={handleSlideChange}
                  spaceBetween={30}
                  slidesPerView={1}
                  breakpoints={{
                    320: { slidesPerView: 1 },
                    768: { slidesPerView: 1.8 },
                    1024: { slidesPerView: 2 },
                    1280: { slidesPerView: 2.8 },
                  }}
              navigation={{
                nextEl: ".swiper-button-next-custom-complex",
                prevEl: ".swiper-button-prev-custom-complex",
              }}
              pagination={{
                el: ".custom-pagination-complex",
                clickable: true,
                renderBullet: (index, className) => {
                  return `<span class="${className} custom-bullet w-[30px]! rounded-[80px]!">${
                    index + 1
                  }</span>`;
                },
              }}
              modules={[Navigation, Pagination]}
              className=""
            >
              {testimonials.map((t: Testimonial, i) => (
                <SwiperSlide key={i} className="h-auto! flex items-stretch">
                  <div
                    style={style}
                    className="h-full flex flex-col gap-4 md:gap-6 bg-white p-3 md:p-6 rounded-lg border border-gray-4"
                  >
                    <p className="flex-1 text-black-2 2xl:text-lg leading-relaxed">{`"${t.message}"`}</p>
                    <div className="flex gap-4 mob-md:flex-wrap">
                      <Image
                        src={t.image}
                        alt={t.name}
                        width={76}
                        height={76}
                        className="object-cover"
                      />
                      <div className="">
                        <p className="font-medium text-lg text-black-1">
                          {t.name}
                        </p>
                        <p className="text-sm text-black-2">{t.role}</p>
                      </div>
                      <div className="hidden ml-auto text-test-date text-md mob-md:h-0 mob-md:-translate-y-4 whitespace-nowrap">
                        {t.date}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              <div className="custom-pagination-complex mt-4 md:mt-6 flex justify-center gap-1"></div>
            </Swiper>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center text-gray-500  border border-gray-5">
              {/* No Tesminials Available!!! */}
              <NoSearchResults
                className="justify-center items-center"
                placeholder="Error Loading Tesminials!!!"
              />
            </div>
          )}
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <Image
          src={"/homepage/testi-abs.webp"}
          alt="testimonial bg style"
          width={500}
          height={500}
          className="w-full h-full object-contain object-left"
        />
      </div>
    </section>
  );
};

export default StaticTestimonial;
