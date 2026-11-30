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
// see note 1
import SearchWithSuggestions, {
  SearchDropdownItem,
} from "../../common/SearchWithSuggestions";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchNewsAndArticles } from "@/lib/news-and-articles/api";

const SEARCH_SUGGESTIONS_MIN_CHARS = 3;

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
  const {
    h1Text,
    categories,
    setCategories,
    activeCategory,
    setActiveCategory,
    newsListRef,
  } = props;
  const { searchTerm, handleEventSearchChange } = useSearch();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const swiperRef = useRef<SwiperRef | null>(null);

  // see note 2
  const [suggestions, setSuggestions] = useState<SearchDropdownItem[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const suggestionsControllerRef = useRef<AbortController | null>(null);

  const fetchSuggestions = useDebounce(async (value: string, categoryId: string) => {
    const controller = new AbortController();
    if (suggestionsControllerRef.current) {
      suggestionsControllerRef.current.abort();
    }
    suggestionsControllerRef.current = controller;
    setSuggestionsLoading(true);
    const response = await fetchNewsAndArticles(
      { CategoryID: categoryId, search_text: value, ArticleType: "" },
      { page: 1 },
      controller.signal,
    );
    // see note 4: fetchNewsAndArticles swallows the abort and resolves
    // instead of rejecting, so a superseded call must check this itself.
    if (controller.signal.aborted) return;
    if (response.statusCode === 200 && response.data) {
      setSuggestions(
        response.data.map(
          (article: { ArticleID: string; Title: string; Url: string }) => ({
            id: article.ArticleID,
            name: article.Title,
            link: `/news-and-articles/${article.Url}`,
          }),
        ),
      );
    } else {
      setSuggestions([]);
    }
    setSuggestionsLoading(false);
  }, 300);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length < SEARCH_SUGGESTIONS_MIN_CHARS) {
      setSuggestions([]);
      return;
    }
    fetchSuggestions(trimmed, String(activeCategory?.id || ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, activeCategory]);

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

            {/* see note 3 */}
            <SearchWithSuggestions
              searchTerm={searchTerm}
              results={suggestions}
              loading={suggestionsLoading}
              minChars={SEARCH_SUGGESTIONS_MIN_CHARS}
            >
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
            </SearchWithSuggestions>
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

/* NOTES

[1] `SearchWithSuggestions` (2026-09-09) — the live suggestions dropdown
("type → white box of matching results appears below the input"), same
behaviour already shipped on the RD listing pages (reports, resource-center,
industrial-products-list, all via `BrowseByCategoryV2`'s built-in dropdown).
See `common/SearchWithSuggestions.tsx` for the extracted, standalone version
used here.

[2] Suggestions fetch — independent, debounced 300ms call to the SAME
endpoint the main grid uses (`fetchNewsAndArticles`), no result cap (no
`limit` passed — backend default page size), gated at
`SEARCH_SUGGESTIONS_MIN_CHARS` (3, matching the site-wide search-min-chars
convention). `CategoryID` is passed through from `activeCategory` (same
`String(activeCategory?.id || "")` shape `ArticleCard` uses for the main
grid) so the dropdown stays scoped to whichever category tab is selected —
switching tabs re-fires the debounced fetch for the current search term.
Deliberately separate from `ArticleCard`'s own full-grid fetch
(which lives in a different component and drives pagination) rather than
lifting shared state — mirrors how the PCR store's `ProductSearch.tsx`
dropdown already does its own self-contained fetch. Each suggestion links
straight to `/news-and-articles/<Url>`.

[3] Wiring — the existing input/button markup is unchanged; it's now wrapped
in `<SearchWithSuggestions>` so the dropdown panel positions directly under
it. Typing still updates `searchTerm` via the existing `SearchContext`
exactly as before (still drives the full grid below through `ArticleCard`);
this dropdown is a pure addition, not a replacement for that.

[4] Stale-response guard (2026-09-09) — `fetchNewsAndArticles` catches the
abort internally and resolves with `{statusCode:0}` rather than rejecting,
so the aborted call's own continuation still runs to completion. Without
the `controller.signal.aborted` check, a stale call finishing after a
newer one could flash "No results" (or hide the loading state) over the
correct, already-set results. Mirrors the request-id guard added to the
equivalent blog listing dropdown (`blog-listings/BlogListClient.tsx`).

*/
