"use client";

import "../style.css";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import Swiper - defers ~30KB of JS until after initial render
const SwiperComponent = dynamic(
  () => import("./HomePageBannerSwiper"),
  {
    ssr: false,
    loading: () => <StaticCarouselFallback />,
  }
);

const bannerServices = [
  {
    index: 1,
    name: "Complexity Reduction",
    img: "/homepage/complexity-reduction.webp",
    url: "/complexity-reduction",
  },
  {
    index: 2,
    name: "Cost Model",
    img: "/homepage/cost-model.webp",
    url: "/digital-should-cost-model",
  },
  {
    index: 3,
    name: "Procure 360",
    img: "/homepage/procure-360.webp",
    url: "/procure-360",
  },
  {
    index: 4,
    name: "Sourcing Compass",
    img: "/homepage/sourcing-compass.webp",
    url: "/sourcing-compass",
  },
  {
    index: 5,
    name: "Spend Analytics",
    img: "/homepage/spend-analytics.webp",
    url: "/spend-analytics",
  },
];

// Static fallback shown while Swiper loads - prevents layout shift
function StaticCarouselFallback() {
  return (
    <div className="flex gap-[30px] overflow-hidden">
      {bannerServices.slice(0, 3).map((item, idx) => (
        <Link
          key={idx}
          href={item.url}
          className="block relative flex-shrink-0 w-full md:w-[calc(50%-15px)] lg:w-[calc(33.33%-20px)] rounded-lg md:border border-white/20 aspect-[431/216]"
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
      ))}
    </div>
  );
}

function HomePageBanner() {
  const [showSwiper, setShowSwiper] = useState(false);

  // Defer Swiper loading until after LCP
  useEffect(() => {
    // Wait for idle time or 100ms, whichever comes first
    if (typeof requestIdleCallback !== "undefined") {
      const id = requestIdleCallback(() => setShowSwiper(true), { timeout: 500 });
      return () => cancelIdleCallback(id);
    } else {
      const timer = setTimeout(() => setShowSwiper(true), 100);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <section className="pr-homepage-banner-section relative stn-pad-x mb-5">
      <Image
        src="/homepage-banner.webp"
        alt="Banner background"
        fill
        fetchPriority="high"
        priority
        quality={75}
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
              aria-label="Previous slide"
              className="swiper-button-prev-custom-1 rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer"
            >
              <ArrowLeft
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
            <span className="text-gray-5">Our Digital Offerings</span>
            <button
              aria-label="Next slide"
              className="swiper-button-next-custom-1 rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer"
            >
              <ArrowRight
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Carousel - Static fallback until Swiper loads */}
          <div className="carousel md:mr-[-36px] mob-sm:pb-4">
            {showSwiper ? (
              <SwiperComponent bannerServices={bannerServices} />
            ) : (
              <StaticCarouselFallback />
            )}
            <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2 mob-sm:hidden"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePageBanner;
