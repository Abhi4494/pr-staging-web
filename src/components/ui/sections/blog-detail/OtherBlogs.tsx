"use client";

// import { BlogContent } from "@/app/blog-listings/page";
// import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { RelatedBlog } from "@/interfaces";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";

function OtherBlogs({ blogs }: { blogs?: RelatedBlog[] }) {

  if (!blogs) return null;

  return (
    <>
      <div className="p-5 bg-gray-1 rounded-lg mb-[50px]">
        <div className="flex flex-col md:flex-row space-y-4 justify-between md:items-center mb-6">
          <h4 className="text-2xl font-semibold md:mb-0">
            Read Other Blogs In This Category
          </h4>
          <div className="flex justify-between items-center gap-3">
            <Btn
              type="button"
              pressScale={0.9}
              className={`swiper-button-prev-blogs-1 rounded bg-white hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer ${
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
              className={`swiper-button-next-blogs-1 rounded bg-white hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer ${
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
          {blogs.map((blog, index) => (
            <SwiperSlide key={index}>
              <Btn href={blog.Url} pressScale={0.98} className="group">
                <div className="rounded border border-gray-4 md:h-[170px] min-[400px]:h-[194px] min-[350px]:h-[170px] h-[140px]">
                  <ImageComp
                    src={blog.CardImage}
                    width={500}
                    height={500}
                    alt={blog.Title}
                    className="w-full h-full rounded"
                    defaultClassName="w-full h-full"
                    defaultImageClassName="w-full h-full 2xl:object-cover"
                  />
                </div>
                <div className="py-4">
                  <h5 className="text-lg text-purple-2 group-hover:underline line-clamp-2">
                    {blog.Title}
                  </h5>
                </div>
              </Btn>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}

export default OtherBlogs;
