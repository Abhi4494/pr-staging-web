"use client";

import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; //Share2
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
import { HashTagList, NewsArticle } from "@/interfaces";
import CustomLoader from "../../common/loader/LoaderV5";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import SideNews from "./SideNews";
import ImageComp from "../../common/defaults/ImageComp";
import { REF } from "@/types";
import { isArrayValidAndNotEmpty, handleScrollIntoView } from "@/utils/helpers";
import Btn from "../../common/Btn";
// import LoaderV2 from "../../common/loader/LoaderV2";

type Props = {
  newsListRef?: REF<HTMLDivElement | null>;
  activeCategory?: Industry;
  tagsList?: HashTagList[] | null;
  setActiveCategory?: Dispatch<SetStateAction<Industry | undefined>>;
};

const DEFAULT_PAGE_SIZE = 9;
const SHOW_LATEST_NEWS = 5;
const LATEST_NEWS_CARO = 3;
// see note 2
const MOBILE_COLLAPSED_TAGS = 6; // tags shown by default on < md
const DESKTOP_COLLAPSED_TAGS = 20; // tags shown by default on md+

const ArticleCard = (props: Props) => {
  const { activeCategory, newsListRef, tagsList = [] } = props;
  const showTagList = isArrayValidAndNotEmpty(tagsList);
  // Expand/collapse state for the Tags block — false = collapsed (default).
  const [tagsExpanded, setTagsExpanded] = useState(false);
  // see note 3
  const totalTags = tagsList?.length ?? 0;
  const showToggleMobile = totalTags > MOBILE_COLLAPSED_TAGS;
  const showToggleDesktop = totalTags > DESKTOP_COLLAPSED_TAGS;
  // see note 4
  const { searchTerm, seededSearchFromUrl } = useSearch();
  const [newsList, setNewsList] = useState<NewsArticle[]>([]);
  const [latestNewsList, setLatestNewsList] = useState<NewsArticle[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [onMountingLoad, setOnMountingLoad] = useState(true);
  const controllerRef = useRef<AbortController | null>(null);
  // see note 5
  const seededScrollDoneRef = useRef(false);

  // see note 6
  useEffect(() => {
    if (
      !seededSearchFromUrl ||
      loading ||
      onMountingLoad ||
      seededScrollDoneRef.current ||
      !newsListRef
    )
      return;
    seededScrollDoneRef.current = true;
    handleScrollIntoView(newsListRef, "start", "smooth", "start");
  }, [seededSearchFromUrl, loading, onMountingLoad, newsListRef]);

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

  const debounceNewsAndArticles = useDebounce(
    async (
      currentPage: number,
      pageSize: number,
      category: string | null | undefined,
      search?: string,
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

      // see note 7
      const apiParams = {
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
    300,
  );

  useEffect(() => {
    debounceNewsAndArticles(
      page,
      pageSize,
      String(activeCategory?.id || ""),
      searchTerm,
    );
  }, [page, pageSize, activeCategory, searchTerm]);

  if (onMountingLoad) {
    return (
      <div className="my-6 h-[85vh] rounded-lg bg-white shadow-sm flex justify-center items-center py-20">
        <CustomLoader />
      </div>
    );
  }

  return (
    <section className=" py-[25px] space-y text-white">
      {latestNews && latestNews.length > 0 && (
        <div className="relative flex xl:flex-row flex-col bg-white p-4 gap-6 rounded-lg mb-6 tab-sm:shadow-sm">
          {carouselNews.length > 0 && (
            <div className="relative  w-full">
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
                    return `<span class="${className} w-8! h-2.5! rounded-lg! transition-colors duration-300"></span>`;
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
                    <Btn
                      href={`/news-and-articles/${news.Url}`}
                      pressScale={0.98}
                      className={`overflow-hidden relative h-full group ${searchTerm}`}
                    >
                      <div className="flex flex-col md:flex-row relative w-full">
                        {/* see note 8 */}
                        <ImageComp
                          src={news.BannerImage}
                          alt={news.Title}
                          width={500}
                          height={306}
                          className="rounded-md"
                          defaultClassName="lg:w-1/2 relative aspect-[16/9] lg:aspect-auto lg:h-[306px]"
                          customImageClassName="object-left"
                          {...(index === 0 && { priority: true })}
                        />
                        <div className="lg:w-1/2 p-2 md:p-6 self-center">
                          <h2 className="text-black-1 group-hover:underline md:text-2xl text-lg leading-relaxed font-medium">
                            {news.Title}
                          </h2>
                          <p className="text-black-2 group-hover:underline">
                            {news.ShortDescription}
                          </p>
                        </div>
                      </div>
                    </Btn>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Swiper Controls */}
              <div className="flex justify-between">
                {/* Custom Pagination */}
                <div className="custom-pagination-news w-fit z-2 flex items-start justify-start space-x-2  rounded-full pr-2 py-2"></div>

                {/* Custom Navigation Controls */}
                <div className="flex gap-2">
                  {/* Previous Slide Button */}
                  <Btn
                    className="newsAndarticles-latest-prev-btn bg-gray-1 text-purple-1 hover:bg-purple-1 hover:text-gray-1 p-2"
                    aria-label="Previous Slide"
                    pressScale={0.9}
                  >
                    <ChevronLeft className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
                  </Btn>
                  {/* Next Slide Button */}
                  <Btn
                    className="newsAndarticles-latest-next-btn bg-gray-1 text-purple-1 hover:bg-purple-1 hover:text-gray-1 p-2"
                    aria-label="Next Slide"
                    pressScale={0.9}
                  >
                    <ChevronRight className="w-6 h-6 mob-lg:w-4 mob-lg:h-4" />
                  </Btn>
                </div>
              </div>
            </div>
          )}

          <div className="xl:w-1/2 w-full space-y-7 hidden">
            <SideNews sideNewsNo={1} news={sideNews1} />
            <SideNews sideNewsNo={2} news={sideNews2} />
          </div>
        </div>
      )}
      {showTagList && (
        <div className="bg-white border border-gray-1 p-4 rounded mb-6">
          <h2 className="stn-h2 text-black-1 mb-5">Tags</h2>
          <div className="flex flex-wrap gap-4">
            {/* see note 9 */}
            {(tagsExpanded
              ? tagsList
              : tagsList.slice(0, DESKTOP_COLLAPSED_TAGS)
            ).map((tag, index) => {
              // see note 10
              const hideOnMobile =
                !tagsExpanded && index >= MOBILE_COLLAPSED_TAGS;
              return (
                <Btn
                  key={index}
                  href={`news-and-articles/tag/${tag.TagUrl}`}
                  pressScale={0.97}
                  className={`bg-gray-1 p-3 backdrop-blur-[26.4px] text-purple-1${
                    hideOnMobile ? " hidden md:block" : ""
                  }`}
                >
                  <p className="">#{tag.TagName}</p>
                </Btn>
              );
            })}
            {/* see note 11 */}
            {showToggleMobile && (
              <Btn
                type="button"
                onClick={() => setTagsExpanded((prev) => !prev)}
                pressScale={0.97}
                className={`bg-purple-1 text-white p-3 rounded-sm hover:opacity-90 transition-opacity${
                  showToggleDesktop ? "" : " md:hidden"
                }`}
                aria-expanded={tagsExpanded}
              >
                {tagsExpanded ? (
                  "Show less"
                ) : (
                  <>
                    <span className="md:hidden">
                      +{totalTags - MOBILE_COLLAPSED_TAGS} more
                    </span>
                    {showToggleDesktop && (
                      <span className="hidden md:inline">
                        +{totalTags - DESKTOP_COLLAPSED_TAGS} more
                      </span>
                    )}
                  </>
                )}
              </Btn>
            )}
          </div>
        </div>
      )}
      {newsList && newsList.length > 0 && !loading ? (
        <>
          <NewsCards newsListRef={newsListRef} newsList={newsList} />
        </>
      ) : (
        <>
          {!onMountingLoad && loading && (
            <div className="flex justify-center items-center py-10">
              <CustomLoader />
            </div>
          )}
          {!onMountingLoad && !loading && (
            <NoSearchResults
              className="md:justify-center h-30 md:items-center"
              placeholder="No News & Articles found for given criteria"
            />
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

/* NOTES

[1] `LATEST_NEWS_CARO` / `MOBILE_COLLAPSED_TAGS` (line ~42) — Tags "show
more / show less" on the NEWS LISTING page (2026-07-06), mirroring the
detail-page pattern (blog-detail/Tags.tsx + news-article-detail/Tags.tsx,
shipped 2026-06-25). The listing rendered EVERY tag flat, so a large tag
pool pushed the news cards far down the page. Collapse to the first N
behind a toggle pill to hard-cap the block height regardless of tag count.
2026-07-06 (later) — RESPONSIVE default per user: desktop keeps ~20 tags
(the wide sidebar fills nicely), mobile drops to 6 (a narrow phone column
showed far too many rows). Rather than branch the JS slice on viewport
(which would reflow the block AFTER hydration → CLS regressor), the
collapsed render always emits the DESKTOP set and CSS `hidden md:block`
drops the mobile overflow — so the server HTML is already correct per
breakpoint and nothing shifts on load. Rollback backup:
dummy/old-code/2026-07-06/news-article-listings_ArticleCard.tsx.bak

[2] `totalTags` / `showToggleMobile` / `showToggleDesktop` — whether the
toggle pill is needed at each breakpoint (mobile caps at 6, desktop at 20).
If the whole tag pool fits under a breakpoint's cap, that breakpoint shows
every tag and needs no toggle there.

[3] `seededSearchFromUrl` — true only when the wrapping SearchProvider
opted into the ?search= URL seed AND a valid param was applied on landing
(websearch "View All" flow, 2026-08-13). Old/preserved:
`const [activeIndex, setActiveIndex] = useState(1);` (pre-dates the Swiper
ref-based nav wiring at the bottom of this note block).

[4] `seededScrollDoneRef` — one-shot guard for the seeded-landing scroll
below: scroll exactly once (first seeded results render), never on later
loading flips from the user's own typing / category clicks / pagination.

[5] Seeded-landing auto-scroll effect (2026-08-13 follow-up): when the page
landed via a websearch "View All" click, scroll the filtered news grid
(`newsListRef` — attached inside NewsCards) into view ONCE after the
seeded fetch resolves. `onMountingLoad` gate matters: while it's true the
component renders only the full-page loader and NewsCards (the ref target)
doesn't exist yet. Plain landings never scroll. If the seeded search has 0
results NewsCards isn't rendered, the ref stays null and
handleScrollIntoView's optional chaining makes this a safe no-op.

[6] `apiParams` — old/preserved: `product_type: "price-trend",` (this
listing has never sent that field; leftover from an earlier copy-paste of
a price-trend fetcher).

[7] Latest-news Swiper image sizing (2026-09-09): mirrors the identical fix
already shipped for the blog listing carousel
(blog-listings/BlogCarousel.tsx, commit dfa441e0, "performance transfer to
improving"). The old `defaultClassName="lg:w-1/2 h-auto relative"` +
`customImageClassName="md:min-h-[306px] object-left"` gave the image
container no reserved height of its own — `h-auto` just follows content,
and `min-h-[306px]` sat on the INNER <Image>, not the outer relative
wrapper Swiper measures. Before Swiper's JS fully initializes (and before
the image finishes loading), the slide had no real height, so the whole
carousel + pagination row rendered tall/collapsed and then snapped to its
correct height once Swiper/the image settled — the large gap between the
pagination and the image on first load that then "stabilizes". Fix: give
the OUTER container an explicit box up front — `aspect-[16/9]` on mobile
(no `lg:w-1/2` yet, image is full-width) and a fixed `lg:h-[306px]` at the
`lg:` breakpoint where the image and text split into two `lg:w-1/2`
columns (matching this component's own breakpoint, not blog's `md:`).
`height={306}` on the `<ImageComp>` now matches the real rendered height
(was 500, i.e. wrong intrinsic ratio). Also added `priority` on the first
slide (`index === 0`) like the blog fix, since it's the LCP candidate on
this page.

[8] Tag list render (line ~309) — collapsed render emits the DESKTOP set
(first 20); expanded emits the full list. Original API order preserved (no
sort), matching the detail pages.

[9] `hideOnMobile` — while collapsed, tags past the MOBILE cap (6) are
display:none on phones (`hidden`) but visible md+ (`md:block`), so the
mobile default is ~6 and the desktop default ~20 from the SAME server HTML
— no post-hydration reflow (no CLS). Expanded → all show.

[10] Toggle pill (line ~335) — brand purple so it reads as an action. Shown
when EITHER breakpoint has hidden tags; `md:hidden` when only mobile
overflows (desktop already shows everything ≤ 20). The "+N more" count
differs per breakpoint, so both labels are rendered and CSS picks the right
one.

[11] Legacy scaffolding, pre-existing (predates this session, preserved
rather than deleted per repo rule) — two commented-out example card
layouts (side-news cards with a Share2 icon, a hardcoded "Sep 15, 2024"
date, and Spy-Balloon/Airports placeholder copy) that were never wired up,
plus a dead `data` array of 4 "Gold prices" carousel items and a
ref-based Swiper nav-init effect (`onSwiper`/`onSlideChange` wiring
`prevRef`/`nextRef`/`activeIndex`) from before the component switched to
the `nextEl`/`prevEl` class-selector navigation it uses today:

  {/* <div className="flex lg:flex-row flex-col bg-white  gap-6 rounded-lg">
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
            </div> *\/}
  {/* <div className="flex lg:flex-row  flex-col bg-white  gap-6 rounded-lg">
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
            </div> *\/}

  //   {
  //     id: 1,
  //     image: "/news-article/caro.webp",
  //     title:
  //       "Gold prices have been recently rising amid slipping dollar value and global market instability",
  //   },
  //   { id: 2, image: "/news-article/caro.webp", title: "Gold prices 2 ..." },
  //   { id: 3, image: "/news-article/caro.webp", title: "Gold prices 3 ..." },
  //   { id: 4, image: "/news-article/caro.webp", title: "Gold prices 4 ..." },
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

*/
