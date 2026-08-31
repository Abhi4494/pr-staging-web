"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, File, SquareMenu } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Grid } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/grid";
import Link from "next/link";
import React from "react";
import { fetchNewsAndArticles } from "@/lib/news-and-articles/api";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import UpdateCenterSkeleton from "./skeletons/UpdateCenterSkeleton";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";

// interface Posts = {}

type SwiperList = {
  id: number;
  type: string;
  title: string;
  date: string;
  desc: string;
  image: string;
  url: string;
};

const DEFAULT_SWIPER_LIST_LENGTH = 12;

// 2026-05-06 — V3-port (homepage SSR/Suspense pass).
// Optional `initialData` prop lets a server wrapper (ServerSections.tsx)
// pre-fetch news+blogs and hand the merged swiper list down. When present,
// the client-side useEffect fetch below is skipped — single source of truth.
type UpdateCenterProps = {
  initialData?: SwiperList[] | null;
};

export default function UpdateCenter({ initialData }: UpdateCenterProps = {}) {
  // Initialize state from server data if available, else null.
  const [swiperList, setSwiperList] = React.useState<SwiperList[] | null>(
    initialData ?? null,
  );
  // Skip the loading state entirely when server already supplied data.
  const [isLoading, setIsLoading] = React.useState(!initialData);
  // 2026-05-07 — Option 4 (skeleton-until-init). Flips to true on
  // Swiper's `onSwiper` callback, AFTER Swiper has measured the
  // container width and applied final slide widths. Keeps the
  // skeleton on screen during the brief init window so users never
  // see the pre-init "one full-width stacked slide" flash. Resets to
  // false if `initialData` later flips and the component re-mounts a
  // fresh Swiper (rare path — only in dev with HMR).
  const [swiperReady, setSwiperReady] = React.useState(false);

  React.useEffect(() => {
    // Server-provided data path: skip the client fetch (avoids double-fetch)
    // ONLY when the server actually handed us data (a real array).
    //
    // 2026-05-20 — Bug fix. The three prop states are:
    //   • `undefined`     → prop not passed; client must fetch.
    //   • `SwiperList[]`  → server fetch succeeded; use it as-is, no refetch.
    //   • `null`          → server fetch FAILED / non-200 (see ServerSections
    //                       `UpdateCenterServer`, which inits `swiperList = null`).
    //
    // The previous guard `if (initialData !== undefined) return;` bailed for
    // BOTH the array AND the `null` case. Combined with the `isLoading` init
    // of `!initialData` (true for `null`), a failed server fetch left
    // `isLoading` stuck `true` forever — `setIsLoading(false)` lived past the
    // early-return and never ran — so the section showed the loading skeleton
    // permanently and the `swiperList === null` hide branch below was never
    // reached.
    //
    // New semantics: treat server `null` as "server tried and failed — let the
    // client retry". Only a truthy (array) `initialData` short-circuits the
    // fetch. On `null` we fall through, the client re-fetches, and if THAT
    // also fails we `setSwiperList(null)` + `setIsLoading(false)` → the
    // `swiperList === null` branch hides the section cleanly.
    // if (initialData !== undefined) return;
    if (initialData) return;

    async function loadPosts() {
      setIsLoading(true);
      const newsResponse = await fetchNewsAndArticles();
      const blogsResponse = await fetchBlogsList();

      if (newsResponse.statusCode !== 200 || blogsResponse.statusCode !== 200) {
        setSwiperList(null);
      } else {
        const aggregatedList = Array.from(
          { length: DEFAULT_SWIPER_LIST_LENGTH },
          (_, i) => i,
        )
          // 2026-05-06 — Ported guard from V3. Without this, if either
          // response returns fewer than DEFAULT_SWIPER_LIST_LENGTH items
          // the .map below throws (cannot read .ArticleID/.BlogID of
          // undefined). Critical now that the same data path runs server-side
          // via Suspense — an uncaught throw escalates to the Suspense error
          // state and blanks the section.
          .filter((i) => blogsResponse.data[i] && newsResponse.data[i])
          .map((d) => {
            const blogData = blogsResponse.data[d];
            const newsData = newsResponse.data[d];

            return [
              {
                id: newsData.ArticleID,
                type: "News & Articles",
                title: newsData.Title,
                date: newsData.PublishedDate,
                desc: newsData.ShortDescription,
                image: newsData.CardImage,
                url: newsData.Url,
              },
              {
                id: blogData.BlogID,
                type: "Blogs",
                title: blogData.Title,
                date: blogData.PublishedDate,
                desc: blogData.ShortDescription,
                image: blogData.CardImage,
                url: blogData.Url,
              },
            ];
          })
          .flat();
        // .slice(0, DEFAULT_SWIPER_LIST_LENGTH);

        setSwiperList(aggregatedList);
      }
      setIsLoading(false);
    }
    loadPosts();
  }, [initialData]);

  // Show skeleton while loading
  if (isLoading) {
    return (
      <div className="stn-pad-x">
        <UpdateCenterSkeleton />
      </div>
    );
  }

  // Hide section if no data
  if (swiperList === null) {
    return null;
  }

  return (
    // 2026-05-07 — Option 4 (skeleton-until-init):
    //   • Wrap the section in a `relative` parent so the absolute-
    //     positioned section below has a positioned ancestor to anchor
    //     to (instead of escaping all the way out to the viewport).
    //   • Render the skeleton in normal flow when !swiperReady — its
    //     height defines the wrapper's height while the real section
    //     is out of flow, so the page below sees a stable height for
    //     this region during the swiper-init window.
    //   • Render the real <section> always (so Swiper can mount,
    //     measure container width, and fire `onSwiper`) — but
    //     position it absolute + opacity-0 + pointer-events-none
    //     while !swiperReady so it does NOT contribute to layout
    //     height and cannot catch focus/clicks while invisible.
    //   • `aria-hidden` keeps the still-mounted-but-invisible swiper
    //     out of the AT tree during init.
    //   • Caveat (deliberately not addressed in this commit): if the
    //     skeleton's height differs from the real swiper's natural
    //     height, the swap from skeleton → static section still
    //     produces a CLS event. Option 4 alone is being measured in
    //     isolation; if residual CLS remains after this lands, follow
    //     up with option 2 (min-height) or a skeleton-grid fix.
    <div className="relative">
      {!swiperReady && (
        <div className="stn-pad-x">
          <UpdateCenterSkeleton />
        </div>
      )}
      <section
        className="update-center-section bg-gray-1 py-8 px-[36px] tab-sm:px-4"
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
        <div className="uc-container">
        <div className="heading-area text-center mb-8">
          <h2 className="stn-h2 font-medium text-purple-1 ">Update Center</h2>
          <p className="text-center text-gray-600 mx-auto">
            Access regularly updated articles, news briefs, and analytical notes
            designed to keep procurement and sourcing teams informed about
            shifting markets and cost drivers.
          </p>
        </div>
        <div className="">
          <div className="flex justify-between items-center">
            {/* Buttons */}
            <div className="flex flex-wrap md:justify-center tab-sm:items-center gap-4 mb-10">
              <Link
                href={"/news-and-articles"}
                className="relative flex items-center gap-2 bg-white border border-purple-1 px-2 md:px-5 py-2 rounded-xl text-purple-1 hover:text-white text-md hover:bg-purple-1 active:scale-[0.97] transition-transform duration-100"
              >
                <span>
                  <SquareMenu />
                </span>{" "}
                View All News
                <LinkPendingIndicator />
              </Link>
              <Link
                href={"/blogs"}
                className="relative flex items-center gap-2 bg-white border border-purple-1 px-2 md:px-5 py-2 rounded-xl text-purple-1 hover:text-white text-md hover:bg-purple-1 active:scale-[0.97] transition-transform duration-100"
              >
                <span>
                  <File strokeWidth={1.5} />
                </span>{" "}
                View All Blogs
                <LinkPendingIndicator />
              </Link>
            </div>

            {/* Carousel Navigation */}
            <div className="flex justify-end gap-3 mb-4 tab-sm:mb-10">
              <button
                aria-label="Previous updates"
                className="swiper-button-prev-custom rounded-sm bg-white border border-purple-1 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer active:scale-90 transition-transform duration-100"
              >
                <ArrowLeft
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </button>
              <button
                aria-label="Next updates"
                className="swiper-button-next-custom rounded-sm bg-white border border-purple-1 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer active:scale-90 transition-transform duration-100"
              >
                <ArrowRight
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>

          {/* Cards */}
          <Swiper
            // 2026-05-07 — Option 4 (skeleton-until-init). Fires once
            // Swiper has been instantiated and slide widths have been
            // calculated and applied — at that point it is safe to
            // reveal the section without users seeing the pre-init
            // full-width-stacked-slides flash.
            onSwiper={() => setSwiperReady(true)}
            spaceBetween={30}
            slidesPerView={2}
            grid={{
              rows: 2, // 2 rows
              fill: "row", // fill rows first
            }}
            // slidesPerGroup={1}
            breakpoints={{
              0: { slidesPerView: 1, grid: { rows: 1 } },
              768: { slidesPerView: 2, grid: { rows: 1 } },
              1024: { slidesPerView: 2, grid: { rows: 2 } },
              1200: { slidesPerView: 2, grid: { rows: 2 } },
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            // pagination={{ clickable: true }}
            pagination={{
              el: ".custom-pagination",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} custom-bullet">${
                  index + 1
                }</span>`;
              },
            }}
            // loop={true}
            // autoplay={{ delay: 2500, disableOnInteraction: false }}
            modules={[Navigation, Pagination, Grid, Autoplay]}
          >
            <div className="bg-gray-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
              {swiperList.map((p, idx) => {
                const url =
                  p.type === "Blogs"
                    ? `/blog/${p.url}`
                    : `/news-and-articles/${p.url}`;

                return (
                  <SwiperSlide key={idx} className="">
                    <div className="flex gap-2 flex-col lg:flex-row">
                      <div className="relative lg:w-1/2 w-full lg:max-h-[225px] h-60">
                        <Image
                          src={p.image}
                          alt={p.type}
                          // fill
                          width={500}
                          height={500}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <span className="absolute top-2 left-2 bg-black/42 text-white text-xs px-4 py-2 rounded">
                          {p.type}
                        </span>
                      </div>
                      <div className="lg:w-1/2 p-4 rounded-lg bg-white flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-normal text-black-1 line-clamp-2">
                            {p.title}
                          </h3>
                          <p className="text-sm text-black-3-1 mt-1">
                            {p.date}
                          </p>
                          <p className="text-md text-gray-6 mt-2 line-clamp-3">
                            {p.desc}
                          </p>
                        </div>
                        <Link
                          href={url}
                          className="relative text-purple-1 text-md mt-2 underline underline-offset-4 hover:text-purple-500 inline-block w-fit active:scale-[0.97] transition-transform duration-100"
                        >
                          Learn More
                          <LinkPendingIndicator />
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </div>
            <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2 mob-sm:hidden"></div>
          </Swiper>
        </div>
      </div>
    </section>
    </div>
  );
}

// const posts = [
//   {
//     type: "News & Articles",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-article-img.webp", // Replace with actual path
//   },
//   {
//     type: "Blogs",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-blog-img.webp", // Replace with actual path
//   },
//   {
//     type: "News & Articles",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-article-img.webp", // Replace with actual path
//   },
//   {
//     type: "Blogs",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-blog-img.webp", // Replace with actual path
//   },
//   {
//     type: "News & Articles",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-article-img.webp", // Replace with actual path
//   },
//   {
//     type: "Blogs",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-blog-img.webp", // Replace with actual path
//   },
//   {
//     type: "News & Articles",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-article-img.webp", // Replace with actual path
//   },
//   {
//     type: "Blogs",
//     title: "Natural gas prices have been Rising Recently...",
//     date: "Mar 07, 2025",
//     desc: "Natural gas prices have risen sharply in response to extreme winter conditions across North America...",
//     image: "/update-center-blog-img.webp", // Replace with actual path
//   },
// ];
