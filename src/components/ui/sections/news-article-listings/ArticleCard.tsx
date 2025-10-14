"use client";

import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"; //Share2
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import Image from "next/image";
import NewsCards from "./NewsCards";
// import NewsList from "./NewsList";
import { useSearch } from "../../common/new_context_providers/SearchContext";
import { Industry } from "../industrial-products-covered/BrowseIndustry";
import { useDebounce } from "@/hooks/useDebounce";
import CustomPagination from "../../common/CustomPagination";
import { fetchNewsAndArticles } from "@/lib/news-and-articles/api";
import { NewsArticle } from "@/interfaces";
import LoaderV3 from "../../common/loader/LoaderV3";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import SideNews from "./SideNews";
import ImageComp from "../../common/defaults/ImageComp";
import { REF } from "@/types";
import Link from "next/link";
// import LoaderV2 from "../../common/loader/LoaderV2";

type Props = {
  newsListRef?: REF<HTMLDivElement | null>;
  activeCategory?: Industry;
  setActiveCategory?: Dispatch<SetStateAction<Industry | undefined>>;
};

const DEFAULT_PAGE_SIZE = 9;
const SHOW_LATEST_NEWS = 5;
const LATEST_NEWS_CARO = 3;

const ArticleCard = (props: Props) => {
  const { activeCategory, newsListRef } = props;
  const { searchTerm } = useSearch();
  // const [activeIndex, setActiveIndex] = useState(1);
  const [newsList, setNewsList] = useState<NewsArticle[]>([]);
  const [latestNewsList, setLatestNewsList] = useState<NewsArticle[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [onMountingLoad, setOnMountingLoad] = useState(true);
  const controllerRef = useRef<AbortController | null>(null);

  const latestNews =
    latestNewsList && latestNewsList.length === SHOW_LATEST_NEWS
      ? latestNewsList.slice(0, SHOW_LATEST_NEWS)
      : [];

  const carouselNews =
    latestNews.length > LATEST_NEWS_CARO
      ? latestNews.slice(0, LATEST_NEWS_CARO)
      : [];
  const sideNews1 =
    latestNews.length >= LATEST_NEWS_CARO + 2
      ? latestNews.slice(LATEST_NEWS_CARO, LATEST_NEWS_CARO + 1)[0]
      : null;
  const sideNews2 =
    latestNews.length >= LATEST_NEWS_CARO + 2
      ? latestNews.slice(LATEST_NEWS_CARO + 1, LATEST_NEWS_CARO + 2)[0]
      : null;

  // console.log(activeCategory, "ff");

  const debounceNewsAndArticles = useDebounce(
    async (
      currentPage: number,
      pageSize: number,
      category: string | null | undefined,
      search?: string
    ) => {
      if (onMountingLoad) setOnMountingLoad(true);
      setLoading(true);
      const controller = new AbortController();
      const signal = controller.signal;

      // Cancel the previous request if it's still running
      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      // Store the current controller reference
      controllerRef.current = controller;

      const apiParams = {
        // product_type: "price-trend",
        page: currentPage,
        limit: pageSize,
      };
      const apiBody = {
        CategoryID: !!category ? category : "",
        search_text: search || "",
        ArticleType: "",
      };

      const response = await fetchNewsAndArticles(apiBody, apiParams, signal);
      if (response.statusCode === 200 && response.data) {
        setNewsList(response.data);
        setTotalPages(response.totalPages);
        if (onMountingLoad) {
          setLatestNewsList(response.data.slice(0, SHOW_LATEST_NEWS));
        }
      } else {
        setNewsList([]);
        setTotalPages(0);
        if (onMountingLoad) {
          setLatestNewsList([]);
        }
      }
      setLoading(false);
      setOnMountingLoad(false);
    },
    300
  );

  useEffect(() => {
    debounceNewsAndArticles(
      page,
      pageSize,
      String(activeCategory?.id || ""),
      searchTerm
    );
  }, [page, pageSize, activeCategory, searchTerm]);

  if (onMountingLoad) {
    return (
      <>
        <div className="md:translate-y-10">
          <LoaderV3 />
        </div>
      </>
    );
  }

  // if (newsList && newsList.length > SHOW_LATEST_NEWS) {
  //   console.log(carouselNews, "caro");
  // }

  return (
    <section className=" py-[25px] md:py-[50px] space-y text-white">
      {latestNews && latestNews.length > 0 && (
        <div className="relative flex xl:flex-row flex-col bg-white p-4 gap-6 rounded-lg mb-6 tab-sm:shadow-sm">
          {/* {left-- row} */}
          {carouselNews.length > 0 && (
            <div className="relative xl:w-1/2  w-full">
              <div className="custom-pagination-news w-fit z-2 absolute right-0 top-0 flex items-center justify-center space-x-2  rounded-full px-2 py-2"></div>
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation={{
                  nextEl: ".newsAndarticles-latest-next-btn",
                  prevEl: ".newsAndarticles-latest-prev-btn",
                }}
                slidesPerView={1}
                spaceBetween={20}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                pagination={{
                  el: ".custom-pagination-news",
                  clickable: true,
                  renderBullet: (index, className) => {
                    return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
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
                {carouselNews.map((news, index) => (
                  <SwiperSlide key={index}>
                    <div
                      className={`"overflow-hidden relative h-full " ${searchTerm}`}
                    >
                      <div className="relative w-full h-[506px] overflow-hidden">
                        <ImageComp
                          src={news.BannerImage}
                          alt={news.Title}
                          className="rounded-md"
                          defaultClassName="w-full h-full relative"
                          customImageClassName="absolute"
                        />

                        <div className=" article-in-market  top-0 p-6 left-0 transform -translate-y-0 z-40 flex justify-between items-center w-full ">
                          <div className="flex items-center gap-2 bg-black/50 p-2 rounded-lg">
                            <Clock className="w-4 h-4 text-white" />
                            <span className="block text-sm">
                              {news.PublishedDate}
                            </span>
                          </div>
                        </div>

                        <Link href={`/news-and-articles/${news.Url}`} className="absolute left-0 bottom-0 p-2 md:p-6 hover:underline">
                          <h2 className="text-white md:text-2xl text-lg leading-relaxed font-medium">
                            {news.Title}
                          </h2>
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* Custom Navigation Controls */}
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-40 flex justify-between w-full">
                {/* Previous Slide Button */}
                <button
                  // ref={prevRef}
                  className="newsAndarticles-latest-prev-btn bg-white text-purple-1 hover:bg-purple-2 hover:text-white p-2 transition"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
                </button>

                {/* Next Slide Button */}
                <button
                  // ref={nextRef}
                  className="newsAndarticles-latest-next-btn bg-white text-purple-1 hover:bg-purple-2 hover:text-white p-2 transition"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
                </button>
              </div>
            </div>
          )}

          {/* { right-row ==} */}
          <div className="xl:w-1/2 w-full space-y-7">
            {/* { right-row card-1 ==} */}
            <SideNews sideNewsNo={1} news={sideNews1} />

            {/* { right-row card-2 ==} */}
            <SideNews sideNewsNo={2} news={sideNews2} />
          </div>
        </div>
      )}
      {(newsList && newsList.length > 0 && !loading) ? (
        <>
          <NewsCards newsListRef={newsListRef} newsList={newsList} />
          {/* <NewsList /> */}
        </>
      ) : (
        <>
          {(!onMountingLoad && loading) && <LoaderV3 />}
          {(!onMountingLoad && !loading) && (
            <NoSearchResults className="md:justify-center h-30 md:items-center" placeholder="No News & Articles found for given criteria" />
          )}
        </>
      )}
      {totalPages !== 0 && (
        <div className="mb-[50px] stn-pad-x relative z-1 mt-10 flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-gray-700">
          <CustomPagination
            page={page}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={[9, 15, 50]}
            onPageChange={(newPage) => {
              setLoading(true);
              setPage(newPage);
            }}
            onPageSizeChange={(newSize) => {
              setLoading(true);
              setPageSize(newSize);
              setPage(1); // Reset page when pageSize changes
            }}
          />
        </div>
      )}
    </section>
  );
};

export default ArticleCard;

{
  /* <div className="flex lg:flex-row flex-col bg-white  gap-6 rounded-lg">
  <div className="flex items-center md:flex-row lg:flex-row flex-col gap-4">
  <div className="lg:w-1/2 md:w-1/2 w-full">
  <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-6" />
            <span className="text-gray-6">Sep 15, 2024</span>
            </div>

            <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-gray-6" />
            <span className="text-gray-6 cursor-pointer">
            Share
            </span>
            </div>
            </div>
            
            <div className="border-b border-gray-2"></div>
            
            <p className="text-black-2 text-base leading-relaxed">
            Secretary of State Antony J.Blinken on Friday canceled a
            weekend trip to Beijing after a Chinese spy balloon was
            sighted above the Rocky Mountain state of Montana,
            igniting a frenzy of media coveragehe United States.
            </p>
            </div>
            </div>
            
            <div className="lg:w-1/2 md:w-1/2 w-full">
            <div className="relative h-64 w-full rounded-md overflow-hidden">
            <Image
            src="/news-article/side-1.webp" // Replace with your image path
            alt="Spy Balloon Crisis"
            layout="fill"
            objectFit="cover"
            className="rounded-md"
            />
            <div className="absolute top-2  right-3 p-1 flex items-center gap-1 bg-black/10 text-white text-sm rounded backdrop-blur-[4.90px]">
            <Clock className="w-4 h-4 text-light-purple" />
            <span>Sep 15, 2024</span>
            </div>
            <div className="absolute bottom-0 left-0 p-4  w-full">
            <h3 className="text-white font-semibold text-lg leading-snug">
          Furor Over Chinese Spy Balloon Leads to a Diplomatic
          Crisis
          </h3>
          </div>
          </div>
            </div>
            </div>
            </div> */
}
{
  /* <div className="flex lg:flex-row  flex-col bg-white  gap-6 rounded-lg">
              <div className="flex items-center md:flex-row lg:flex-row flex-col gap-4">
              <div className="md:w-4/10 w-full">
                  <div className="relative h-55 w-full rounded-md overflow-hidden">
                  <Image
                    src="/news-article/side-2.webp" // Replace with your image path
                    alt="Spy Balloon Crisis"
                      layout="fill"
                      objectFit="cover"
                      className="rounded-md"
                      />
                      </div>
                      </div>
                      
                <div className="md:w-6/10 w-full">
                <div className="flex flex-col  gap-2">
                    <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-6" />
                        <span className="text-gray-6">Sep 15, 2024</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-gray-6" />
                      <span className="text-gray-6 cursor-pointer">
                      Share
                      </span>
                      </div>
                    </div>
                    <div className="border-b border-gray-2"></div>
                    <div>
                      <h3 className="lg:text-xl text-purple-3 font-semibold text-lg">
                      More Airports to Use Greener Glide Approach to Landing
                      </h3>
                      <p className="text-black-2 text-base leading-relaxed">
                      Secretary of State Antony J. Blinken on Friday canceled
                      a weekend trip to Beijing after a Chinese spy balloon
                      was sighted above the Rocky Mountain state of Montana,
                      igniting a frenzy of media coverage.
                      </p>
                      </div>
                      </div>
                </div>
                </div>
            </div> */
}

//   {
//     id: 1,
//     image: "/news-article/caro.webp",
//     title:
//       "Gold prices have been recently rising amid slipping dollar value and global market instability",
//   },
//   {
//     id: 2,
//     image: "/news-article/caro.webp",
//     title:
//       "Gold prices 2 have been recently rising amid slipping dollar value and global market instability",
//   },
//   {
//     id: 3,
//     image: "/news-article/caro.webp",
//     title:
//       "Gold prices 3 have been recently rising amid slipping dollar value and global market instability",
//   },
//   {
//     id: 4,
//     image: "/news-article/caro.webp",
//     title:
//       "Gold prices 4 have been recently rising amid slipping dollar value and global market instability",
//   },
// ];
// const data = [

// onSwiper={(swiper) => {
//   setTimeout(() => {
//     if (
//       swiper.params.navigation &&
//       typeof swiper.params.navigation !== "boolean"
//     ) {
//       swiper.params.navigation.prevEl = prevRef.current;
//       swiper.params.navigation.nextEl = nextRef.current;
//       swiper.navigation.init();
//       swiper.navigation.update();
//     }
//   });
// }}
// onSlideChange={(swiper) =>
//   setActiveIndex((swiper.realIndex % data.length) + 1)
// }
