"use client";

import React, { useRef, useState } from "react";
import Btn from "../../common/Btn";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
// ─────────────────────────────────────────────────────────────────────────
// DISABLED FEATURE — Read-more pill / truncation-tooltip (rolled back).
// The whole TruncatableText + ReadMorePill subsystem on this section is
// intentionally parked: the JSX usages, per-slide truncation state, the
// autoplay-pause-on-tooltip handler, and these imports are all commented out
// together (kept, not deleted, so the affordance can be restored as one unit).
// Pre-pill tooltip-only snapshot lives at dummy/old-code/2026-05-25/. The same
// component still lives in common/TruncatableText.tsx and is used elsewhere
// (Sections.tsx → WhyDatabaseSection) — see that module for the behavior
// contract (portaled tooltip, pointer-type-aware hover/tap, etc.).
// ─────────────────────────────────────────────────────────────────────────
// import {
//   TruncatableText,
//   ReadMorePill,
// } from "@/components/ui/common/TruncatableText";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";

const SLIDE_IMAGES = [
  "/price-trend-products/assistance-from-experts.webp",
  "/price-trend-products/client-satisfaction.webp",
  "/price-trend-products/assured-quality.webp",
  "/price-trend-products/client-satisfaction.webp",
];

// ---------------------------------------------------------------------------
// SlideCard
// ---------------------------------------------------------------------------
// Extracted to give every slide its own truncation state — hooks can't live
// inside a .map() loop, so each card needs its own component instance.
// Tracks whether title/content are currently clipped and renders the
// ReadMorePill when either is.
// ---------------------------------------------------------------------------
type SlideItem = { id: number; image: string; title: string; content: string };
type SlideCardProps = {
  item: SlideItem;
  onTooltipOpenChange?: (open: boolean) => void;
};

const SlideCard: React.FC<SlideCardProps> = ({ item }) => {
  // Parked with the Read-more pill rollback (see file header). When the pill
  // returns, restore this per-slide truncation state, re-destructure
  // `onTooltipOpenChange` above, and uncomment the TruncatableText/pill JSX.
  // const [titleTruncated, setTitleTruncated] = useState(false);
  // const [contentTruncated, setContentTruncated] = useState(false);
  // const showPill = titleTruncated || contentTruncated;

  return (
    <div className="overflow-hidden relative  p-2 h-full">
      <div className="relative w-full h-[300px]  overflow-hidden mb-3">
        <Image
          src={item.image}
          alt={item.title}
          layout="fill"
          className="rounded-md object-cover"
        />
      </div>

      {/* <div className="absolute left-0 bottom-0 w-[70%] md:w-[75%] bg-white rounded-tr-2xl pr-6 py-2"> */}
      <div className="bg-white py-2">
        {/* Original (kept for reference — replaced by TruncatableText below): */}
        {/* <h3 className="text-purple-1 md:text-3xl text-lg  font-medium line-clamp-1"> */}
        <h3 className="text-purple-1 md:text-3xl text-lg  font-medium">
          {item.title}
        </h3>
        {/* <TruncatableText
            as="h3"
            text={item.title}
            lineClamp={1}
            className="text-purple-1 md:text-3xl text-lg  font-medium"
            onOpenChange={onTooltipOpenChange}
            onTruncatedChange={setTitleTruncated}
          /> */}
      </div>
      {/* Original (kept for reference — replaced by TruncatableText below): */}
      {/* <p className="text-base text-black-1 text-justify leading-relaxed line-clamp-4"> */}
      <p className="text-base text-black-1 text-justify leading-relaxed">
        {item.content}
      </p>
      {/* <TruncatableText
        as="p"
        text={item.content}
        lineClamp={4}
        className="text-base text-black-1 text-justify leading-relaxed"
        onOpenChange={onTooltipOpenChange}
        onTruncatedChange={setContentTruncated}
      /> */}

      {/* Pill slot — ALWAYS rendered (with min-h reserving the pill's height)
          so the slide's outer dimensions never change between SSR and
          post-hydration. Previously this whole wrapper was inside
          `{showPill && (...)}`, so cards that turned out to be truncated
          grew by ~30+12 px during hydration and pushed the Swiper wrapper
          (and the pagination beneath it) down — the layout shift the user
          reported. The pill itself is still conditional inside the slot, so
          cards with short copy don't render an unused button. */}
      {/* <div className="mt-3 flex justify-end min-h-[30px]">
        {showPill && (
          <ReadMorePill
            title={item.title}
            content={item.content}
            onOpenChange={onTooltipOpenChange}
          />
        )}
      </div> */}
    </div>
  );
};

const ProcurementDatabase = () => {
  const { staticWords } = usePriceTrendProduct();
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const data: SlideItem[] = [
    {
      id: 1,
      image: SLIDE_IMAGES[0],
      // title: staticWords?.extensive_commodity_price_database || "Extensive Commodity Price Database",
      title:
        staticWords?.commodity_market_intelligence ||
        "Commodity Market Intelligence",
      content:
        staticWords?.track_prices_market_movements ||
        "Track prices, market movements, supply-demand dynamics, and industry developments across hundreds of commodities through a centralized intelligence platform built for informed procurement decisions.",
    },
    {
      id: 2,
      image: SLIDE_IMAGES[1],
      // title: staticWords?.reliable_price_forecasting || "Reliable Price Forecasting & Market Outlooks",
      title:
        staticWords?.price_forecasts_market_outlooks ||
        "Price Forecasts & Market Outlooks",
      content:
        staticWords?.market_fluctuations_and_forecasts ||
        "Understand market fluctuations using analyst-backed forecasts, historical pricing patterns, and evolving industry trends to strengthen sourcing strategies and budget planning.",
    },
    {
      id: 3,
      image: SLIDE_IMAGES[2],
      // title: staticWords?.data_driven_cost_procurement_optimization || "Data Driven Cost & Procurement Optimization",
      title:
        staticWords?.cost_procurement_optimization ||
        "Cost & Procurement Optimization",
      content:
        staticWords?.procurement_cost_optimization_insights ||
        "Leverage cost models, pricing benchmarks, and procurement insights to evaluate purchasing opportunities, improve negotiations, and enhance operational efficiency.",
    },
    {
      id: 4,
      image: SLIDE_IMAGES[3],
      // title: staticWords?.global_coverage_regional_insights || "Global Coverage with region-specific Market Insights",
      title:
        staticWords?.global_regional_market_insights ||
        "Global & Regional Market Insights",
      content:
        staticWords?.regional_market_intelligence_access ||
        "Access region-specific price trends, trade activities, capacity changes, and supply chain developments influencing commodity markets worldwide.",
    },
  ];

  // Swiper instance + open-tooltip counter so autoplay pauses while ANY
  // card's tooltip is showing (especially relevant on mobile, where
  // pauseOnMouseEnter doesn't fire).
  const swiperRef = useRef<SwiperType | null>(null);
  // Parked with the Read-more pill rollback (see file header): this counter +
  // handler paused autoplay while any card's tooltip was open. Restore together
  // with the pill JSX; `useCallback` was also dropped from the React import.
  // const openCountRef = useRef(0);

  // const handleTooltipOpenChange = useCallback((open: boolean) => {
  //   openCountRef.current += open ? 1 : -1;
  //   if (openCountRef.current < 0) openCountRef.current = 0;
  //   const autoplay = swiperRef.current?.autoplay;
  //   if (!autoplay) return;
  //   if (openCountRef.current > 0) {
  //     autoplay.stop();
  //   } else {
  //     autoplay.start();
  //   }
  // }, []);

  return (
    <section className="stn-pad-x md:py-14 xl:pr-0! py-8">
      <h2 className="stn-h2 text-purple-1 mb-6 md:mb-8">
        {staticWords?.why_procurement_database || "Why Procurement Database"}
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={false}
        slidesPerView={1}
        spaceBetween={20}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          // Desktop nicety: pause rotation while user is reading a card.
          // Mobile pause is handled imperatively via handleTooltipOpenChange.
          pauseOnMouseEnter: true,
        }}
        loop={true}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setTimeout(() => {
            if (
              swiper?.params?.navigation &&
              typeof swiper?.params?.navigation !== "boolean"
            ) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }
          });
        }}
        onSlideChange={(swiper) =>
          setActiveIndex((swiper.realIndex % data.length) + 1)
        }
        breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 2.4,
          },
        }}
        className="relative"
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <SlideCard
              item={item}
              // onTooltipOpenChange={handleTooltipOpenChange}
            />
          </SwiperSlide>
        ))}

        {/* Custom Navigation Controls
            2026-05-25 — normalized for layout consistency:
              • row gains `min-h-[40px]` so its vertical footprint is reserved
                up-front (placeholder for the pagination, regardless of which
                slide is active or whether the buttons have wired up yet)
              • buttons gain explicit `w-10 h-10` (was just `p-2`)
              • arrows are fixed at `w-5 h-5` (was responsive
                `w-7 h-7 mob-lg:w-4 mob-lg:h-4`)
              • counter span drops its `lg:w-[2%]` width override
            Net result: the pagination renders the SAME size on every
            breakpoint, and the reserved height matches the actual pagination
            height — no shift on hydration, no breakpoint-driven resize.
            Originals preserved in the inline comments next to each line. */}
        <div className="flex justify-start items-center gap-4 mt-6 min-h-[40px]">
          <Btn
            ref={prevRef}
            // prev: "flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 p-2 transition"
            pressScale={0.9}
            className="flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 transition w-10 h-10"
            aria-label="Previous Slide"
          >
            {/* prev: <ArrowLeft className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" /> */}
            <ArrowLeft className="w-5 h-5" />
          </Btn>

          {/* prev: className="text-base w-auto lg:w-[2%] block text-black-2 font-medium" */}
          <span className="text-base w-auto block text-black-2 font-medium">
            {activeIndex}/{data.length}
          </span>

          <Btn
            ref={nextRef}
            // prev: "flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 p-2 transition"
            pressScale={0.9}
            className="flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 transition w-10 h-10"
            aria-label="Next Slide"
          >
            {/* prev: <ArrowRight className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" /> */}
            <ArrowRight className="w-5 h-5" />
          </Btn>
        </div>
      </Swiper>
    </section>
  );
};

export default ProcurementDatabase;
