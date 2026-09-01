"use client";
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { SwiperRef } from "swiper/react";
import { useSearch } from "../../common/new_context_providers/SearchContext";
import { loadIndustries } from "@/utils/api.helpers";
import { Industry } from "../industrial-products-covered/BrowseIndustry";
import { REF } from "@/types";
import Btn from "../../common/Btn";

type Props = {
  newsListRef?: REF<HTMLDivElement | null>;
  categories?: Industry[];
  setCategories?: Dispatch<SetStateAction<Industry[] | undefined>>;
  activeCategory?: Industry;
  setActiveCategory?: Dispatch<SetStateAction<Industry | undefined>>;
  h1Text?: string;
  breadCrumb?: string;
};

const Banner = (props: Props) => {
  const { h1Text, categories, setCategories, setActiveCategory, newsListRef } =
    props;
  const { searchTerm, handleEventSearchChange } = useSearch();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const swiperRef = useRef<SwiperRef | null>(null);

  const handleScrollToNewsList = () => {
    if (newsListRef && newsListRef.current) {
      newsListRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleSlideClick = (index: number, category?: Industry) => {
    setActiveIndex(Number(index));
    setActiveCategory?.(category);
    if (swiperRef.current) {
      swiperRef.current.swiper.slideToLoop(index); // Move clicked slide to the leftmost
    }
    handleScrollToNewsList();
  };

  useEffect(() => {
    loadIndustries().then((res) => setCategories?.(res));
  }, []);

  return (
    <div className={`xl:h-88 lg:h-84 md:h-82`}>
      <section className="w-full md:absolute relative overflow-hidden md:min-h-[400px] lg:min-h-[412px] xl:min-h-[500px] stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <Image
          src="/news-article/main.webp"
          alt="News and Articles Banner"
          fill
          priority
          className="object-cover object-top-left -z-10"
          sizes="100vw"
        />
        <div className=" mb-4">
          <div className="flex  flex-col md:flex-row justify-between items-center">
            <h1 className="stn-h1">{h1Text || "News and Articles"}</h1>

            <div className="flex justify-center md:justify-normal rounded-xl p-1 lg:max-w-lg bg-black/10">
              <input
                type="text"
                value={searchTerm}
                onChange={handleEventSearchChange}
                placeholder="Search for Headlines"
                className="w-full px-4 py-3 rounded-l-lg text-base text-white placeholder-white focus:outline-none"
              />
              <Btn
                onClick={handleScrollToNewsList}
                pressScale={0.97}
                className="bg-white/20 px-4 md:px-8 py-3 mt-3 md:mt-0 rounded-xl text-white font-medium hover:bg-white hover:text-purple-1  transition-all"
              >
                Search
              </Btn>
            </div>
          </div>

          <p className="max-w-2xl leading-7 my-3 md:my-1">
            A regularly updated stream of market news and analytical articles
            delivering insights into commodity pricing, price volatility,
            regulatory shifts, and global market developments.
          </p>
          <div>
            {/* BreadCrumbs Component */}
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb
                name={props.breadCrumb || "News and Articles"}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
        </div>

        {categories && categories.length > 0 && (
          <div className="swiper-effect">
            <div className="">
              {/* Custom Pagination with Arrow Icons */}
              <div className="flex items-center  space-x-4 mb-4">
                <Btn
                  className={`newsAndarticles-banner-prev-btn p-3 bg-white/20 text-white rounded-md transition-colors duration-200 hover:bg-white hover:text-black`}
                  aria-label="Previous Slide"
                  pressScale={0.9}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Btn>
                <Btn
                  className={`newsAndarticles-banner-next-btn p-3 bg-white/20 text-white rounded-md transition-colors duration-200 hover:bg-white hover:text-black`}
                  aria-label="Next Slide"
                  pressScale={0.9}
                >
                  <ArrowRight className="w-5 h-5" />
                </Btn>
              </div>

              {/* Swiper Container */}
              <div className="swiper-effect">
                <Swiper
                  ref={swiperRef}
                  spaceBetween={10}
                  slidesPerView={1.2}
                  breakpoints={{
                    0: {
                      slidesPerView: 1.2,
                      // spaceBetween: 10,
                    },
                    640: {
                      slidesPerView: 1.2,
                      // spaceBetween: 10,
                    },
                    768: {
                      slidesPerView: 2,
                      // spaceBetween: 10,
                    },
                    1024: {
                      slidesPerView: 3,
                      spaceBetween: 10,
                    },
                    1280: {
                      slidesPerView: 4,
                      spaceBetween: 10,
                    },
                  }}
                  loop={true}
                  pagination={false}
                  navigation={{
                    nextEl: ".newsAndarticles-banner-next-btn",
                    prevEl: ".newsAndarticles-banner-prev-btn",
                  }}
                  modules={[Navigation, Pagination, Scrollbar]}
                >
                  <SwiperSlide>
                    <Btn
                      onClick={() => handleSlideClick(0, undefined)}
                      // onClick={() => goToSlide(index)}
                      pressScale={0.97}
                      className={`flex items-center w-[205px] md:w-auto md:min-w-[245px] h-[72px] md:h-auto px-2 py-3 rounded-lg text-base font-normal transition-colors transition-transform duration-300 ${
                        activeIndex === 0
                          ? "bg-white text-purple-2 justify-center"
                          : "bg-black/10 text-white hover:bg-black/20 justify-start md:justify-center text-left md:text-center"
                      }`}
                    >
                      {"All"}
                    </Btn>
                  </SwiperSlide>
                  {categories.map((category, index) => (
                    <SwiperSlide key={index}>
                      <Btn
                        onClick={() => handleSlideClick(index + 1, category)}
                        // onClick={() => goToSlide(index)}
                        pressScale={0.97}
                        className={`flex items-center w-[205px] md:w-auto md:min-w-[245px] h-[72px] md:h-auto px-2 py-3 rounded-lg text-base font-normal transition-colors transition-transform duration-300 ${
                          activeIndex === index + 1
                            ? "bg-white text-purple-2 justify-center"
                            : "bg-black/10 text-white hover:bg-black/20 justify-start md:justify-center text-left md:text-center md:mx-auto"
                        }`}
                      >
                        {category.name}
                      </Btn>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Banner;

// const swiperRef = useRef<SwiperRef | null>(null);
// const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

// ref={swiperRef}
// onSwiper={(swiper) => {
//   setSwiperInstance(swiper);
// }}
// onSlideChange={(swiper) => {
//   setActiveIndex(swiper.realIndex);
// }}
// // Handle the click for the previous button.
// const prevRef = useRef<HTMLButtonElement | null>(null);
// const nextRef = useRef<HTMLButtonElement | null>(null);

// Function to navigate to a specific slide based on index
// function goToSlide(index: number): void {
//   if (swiperInstance) {
//     swiperInstance.slideTo(index);
//   }
// }

// This function will handle the prev and next buttons.
// function goToPreviousSlide() {
//   if (swiperInstance) {
//     swiperInstance.slidePrev();
//   }
// }

// function goToNextSlide() {
//   if (swiperInstance) {
//     swiperInstance.slideNext();
//   }
// }
// useEffect(() => {
//   // Ensure that swiper instance is properly initialized
//   if (swiperRef.current && swiperRef.current.swiper) {
//     setSwiperInstance(swiperRef.current.swiper);
//   }
// }, []);

// // Define the buttons for the swiper slides.
// const buttons = [
//   "All",
//   "Chemicals",
//   "Food and Beverages",
//   "Healthcare",
//   "Flavours and Fragrances",
//   "Agriculture",
//   "Packaging",
//   "Energy, Metals and Minerals",
//   "Industrial Specialties",
//   "Water Treatment",
// ];
