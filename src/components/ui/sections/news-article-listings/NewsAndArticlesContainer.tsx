"use client";

import ArticleCard from "@/components/ui/sections/news-article-listings/ArticleCard";
import Banner from "@/components/ui/sections/news-article-listings/Banner";
import React from "react";
import { SearchProvider } from "../../common/new_context_providers/SearchContext";
import { Industry } from "../industrial-products-covered/BrowseIndustry";
import { fetchTagsList } from "@/lib/common/api";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { HashTagList } from "@/interfaces";

interface ContainerProps {
  h1Text?: string;
  breadCrumb?: string;
}

const NewsAndArticlesContainer = ({ h1Text: propH1Text, breadCrumb: propBreadCrumb }: ContainerProps) => {
  const [categories, setCategories] = React.useState<Industry[] | undefined>();
  const [tagsList, setTagsList] = React.useState<HashTagList[] | undefined>();
  const [activeCategory, setActiveCategory] = React.useState<
    Industry | undefined
  >();

  const newsListRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    async function loadTags() {
      const tagsResponse = await fetchTagsList({
        tag_for: "News", // Blog or News
      });
      const isTagResponseValid =
        tagsResponse.statusCode === 200 && tagsResponse.data !== undefined;

      const tagsList =
        isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse.data)
          ? tagsResponse.data
          : null;

      setTagsList(tagsList);
    }
    loadTags();
  }, []);

  return (
    <>
      {/* seedSearchFromUrl: prefill the news search box (and pre-filter the
          article grid) from the ?search= param that the websearch "View All"
          button appends (2026-08-13). */}
      <SearchProvider seedSearchFromUrl>
        <div className="relative">
          <Banner
            h1Text={propH1Text || "News and Articles"}
            breadCrumb={propBreadCrumb || "News and Articles"}
            newsListRef={newsListRef}
            categories={categories}
            setCategories={setCategories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <div className="stn-pad-x relative z-11">
            <ArticleCard
              newsListRef={newsListRef}
              tagsList={tagsList}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
          </div>
        </div>
      </SearchProvider>
    </>
  );
};

export default NewsAndArticlesContainer;

//  const handleSlideClick = (index: number) => {
//     if (swiperRef.current) {
//       const swiper = swiperRef.current.swiper;

//       // Determine the slides per view based on the current breakpoint
//       const slidesPerView = swiper.params.slidesPerView;

//       // Calculate the position of the clicked slide relative to the visible slides
//       const clickedPosition = index % slidesPerView;

//       if (clickedPosition === 0) {
//         swiper.slideTo(index); // If clicked on the first visible slide, go to it directly
//       } else if (clickedPosition < slidesPerView / 2) {
//         swiper.slidePrev(); // If clicked on a slide closer to the left, slide to the previous
//       } else {
//         swiper.slideNext(); // If clicked on a slide closer to the right, slide to the next
//       }

//       setActiveIndex(index);
//     }
//   };
