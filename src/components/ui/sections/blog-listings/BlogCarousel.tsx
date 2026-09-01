"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { BlogContent } from "@/app/(site)/(public)/blogs/page";

interface Props {
  blogs: BlogContent[];
}

function LatestBlogCarousel(props: Props) {
  const { blogs = [] } = props;

  return (
    <section>
      <div className="relative w-full stn-pad-x pt-13 pb-4">
        <div className="relative md:px-[75px] w-full">
          {/* Custom Navigation Controls */}
          <BlogNavigation className="absolute inset-0 flex justify-between items-center z-1 max-md:hidden" />
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={{
              nextEl: ".blog-latest-next-btn",
              prevEl: ".blog-latest-prev-btn",
            }}
            slidesPerView={1}
            spaceBetween={20}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              el: ".custom-pagination-blog",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-8! h-2! 2xl:h-2.5! rounded-lg! transition-colors duration-300"></span>`;
              },
            }}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 1,
              },
              1024: {
                slidesPerView: 1,
              },
            }}
            className="relative"
          >
            {blogs.map((blog, index) => (
              <SwiperSlide key={index}>
                <Btn
                  href={`/blog/${blog.Url}`}
                  pressScale={0.98}
                  className={`overflow-hidden relative h-full group`}
                >
                  <div className="flex flex-col md:flex-row relative w-full">
                    <ImageComp
                      src={blog.blogBgImage}
                      alt={blog.headline}
                      width={500}
                      height={306}
                      className="rounded-md"
                      defaultClassName="md:w-1/2 relative aspect-[16/9] md:aspect-auto md:h-[306px]"
                      customImageClassName="object-left"
                      {...(index === 0 && { priority: true })}
                    />
                    <div className="md:w-1/2 p-2 md:p-[25px] md:pt-0 flex flex-col gap-6 text-black-2">
                      <div className="flex gap-2 @max-2xs:flex-col">
                        {blog.categoryName && (
                          <div className="flex gap-2 items-center">
                            <p>{blog.categoryName}</p>
                            <p className="w-[1px] h-4 bg-black-2"></p>
                          </div>
                        )}
                        {blog.date && (
                          <div className="flex gap-2 items-center @2xs:px-2">
                            <p>{blog.date}</p>
                            <p className="w-[1px] h-4 bg-black-2"></p>
                          </div>
                        )}
                      </div>
                      <div className="my-auto flex flex-col gap-2 2xs:my-auto">
                        <h2 className="text-black-1 group-hover:underline md:text-2xl text-lg leading-relaxed font-medium">
                          {blog.headline}
                        </h2>
                        <p className="text-black-2 group-hover:underline">
                          {blog.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </Btn>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Swiper Controls */}
        <div className="flex mt-4 md:justify-center justify-between">
          {/* Custom Pagination */}
          <div className=" custom-pagination-blog w-fit z-2 flex items-start md:justify-center space-x-2  rounded-full pr-2 py-2"></div>

          {/* Custom Navigation Controls */}
          <BlogNavigation className="md:hidden" />
        </div>
      </div>
    </section>
  );
}

export default LatestBlogCarousel;

function BlogNavigation({ className }: { className?: string }) {
  return (
    <div className={`flex gap-2 ${className || ""}`}>
      {/* Previous Slide Button */}
      <Btn
        className="blog-latest-prev-btn bg-gray-1 text-purple-1 hover:bg-purple-1 hover:text-gray-1 p-2"
        aria-label="Previous Slide"
        pressScale={0.9}
      >
        <ChevronLeft className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
      </Btn>
      {/* Next Slide Button */}
      <Btn
        className="blog-latest-next-btn bg-gray-1 text-purple-1 hover:bg-purple-1 hover:text-gray-1 p-2"
        aria-label="Next Slide"
        pressScale={0.9}
      >
        <ChevronRight className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
      </Btn>
    </div>
  );
}
