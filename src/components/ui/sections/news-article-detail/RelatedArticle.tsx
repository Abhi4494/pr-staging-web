"use client";
import React from "react";
// import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNewsArticleProps } from "./NewsArticleDetailContainer";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";

const RelatedArticle = () => {
  const { relatedNewsArticles } = useNewsArticleProps();

  return (
    <div className="stn-pad-x w-full bg-gray-1 rounded-lg py-8 md:py-12">
      <div className="border border-gray-4 rounded bg-white p-4 md:p-6">
        <div className="flex  flex-col md:flex-row space-y-4 justify-between md:items-center mb-6">
          <h4 className="text-2xl font-medium md:mb-0 capitalize">
            Read other news in this category
          </h4>
          <div className="flex justify-between items-center gap-3">
            <Btn
              type="button"
              pressScale={0.9}
              className={`swiper-button-prev-blogs-1 rounded bg-gray-4 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer ${
                false ? "opacity-20 pointer-events-none" : ""
              }`}
            >
              <ArrowLeft
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4 "
                strokeWidth={1.5}
                // color={"#7847dc"}
              />
            </Btn>
            <Btn
              type="button"
              pressScale={0.9}
              className={`swiper-button-next-blogs-1 rounded bg-gray-4 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer ${
                false ? "opacity-20 pointer-events-none" : ""
              }`}
            >
              <ArrowRight
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
                // color={"#7847dc"}
              />
            </Btn>
          </div>
        </div>
        <Swiper
          spaceBetween={20}
          slidesPerView={4}
          navigation={{
            prevEl: ".swiper-button-prev-blogs-1",
            nextEl: ".swiper-button-next-blogs-1",
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
          modules={[Navigation, Pagination, Autoplay]}
        >
          {relatedNewsArticles.map((article, index) => (
            <SwiperSlide key={index}>
              <Btn href={`${article.Url}`} pressScale={0.98} className="group">
                <div className="rounded border border-gray-4 md:h-[170px] min-[400px]:h-[194px] min-[350px]:h-[170px] h-[140px]">
                  <ImageComp
                    src={article.CardImage}
                    width={500}
                    height={500}
                    alt={article.Title}
                    className="w-full h-full rounded"
                    defaultClassName="w-full h-full"
                    defaultImageClassName="w-full h-full 2xl:object-cover"
                  />
                </div>
                <div className="pt-4">
                  <h5 className="text-lg text-purple-2 line-clamp-3 group-hover:underline">
                    {article.Title}
                  </h5>
                </div>
              </Btn>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default RelatedArticle;

// // Dummy blogs data
// const blogs = [
//   {
//     blogBgImage: "/news-article/mob.webp",
//     headline: "Keep your customers in the loop with live chat",
//   },
//   {
//     blogBgImage: "/news-article/tab.webp",
//     headline: "Keep your customers in the loop with live chat",
//   },
//   {
//     blogBgImage: "/news-article/new.webp",
//     headline: "Keep your customers in the loop with live chat",
//   },
//   {
//     blogBgImage: "/news-article/trump.webp",
//     headline: "Keep your customers in the loop with live chat",
//   },
// ];
