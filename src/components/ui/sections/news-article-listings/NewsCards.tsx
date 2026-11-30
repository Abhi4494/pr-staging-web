"use client";

import React from "react";
import {
  // Clock,
  Share2,
} from "lucide-react";
import { NewsArticle } from "@/interfaces";
import ImageComp from "../../common/defaults/ImageComp";
import { REF } from "@/types";
import { handleShareV2 } from "@/utils/helpers";
import Btn from "../../common/Btn";

type Props = {
  newsListRef?: REF<HTMLDivElement | null>;
  newsList: NewsArticle[];
};

const NewsCards = (props: Props) => {
  const { newsList, newsListRef } = props;

  return (
    <div ref={newsListRef} className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {newsList.map((news, index) => (
          <Btn
            href={`/news-and-articles/${news.Url}`}
            key={index}
            pressScale={0.98}
            className="@container group rounded-lg shadow-sm border bg-white overflow-hidden relative flex flex-col p-4"
          >
            {/* Date badge */}
            {/* <div className="absolute top-8 left-6 bg-black/50 text-white text-sm px-2 py-1 rounded-md z-10">
              <div className="flex gap-2 items-center">
                <Clock className="w-4 h-4 text-white" />
                {news.PublishedDate}
              </div>
            </div> */}

            {/* Image */}
            <ImageComp
              src={news.CardImage}
              alt={news.Title}
              width={400}
              height={260}
              //   className="w-full h-60 object-cover pb-3 rounded-t-lg overflow-hidden"
              defaultClassName="w-full h-60"
              defaultImageClassName="w-full h-full object-cover pb-3 rounded-t-lg overflow-hidden"
            />

            {/* Content */}
            <div className="flex flex-col flex-grow">
              <div className="flex items-center justify-between gap-2 text-gray-6 pb-3">
                <div className="flex justify-between @max-2xs:flex-col">
                  {news.categoryName && (
                    <div className="flex gap-2 items-center">
                      <p>{news.categoryName}</p>
                      <p className="w-[1px] h-4 bg-black-2"></p>
                    </div>
                  )}
                  {news.PublishedDate && (
                    <div
                      className={`flex gap-2 items-center ${news.categoryName ? "@2xs:px-2" : "@2xs:pr-2"}`}
                    >
                      <p>{news.PublishedDate}</p>
                      <p className="hidden w-[1px] h-4 bg-black-2"></p>
                    </div>
                  )}
                </div>
                <Btn
                  onClick={() =>
                    handleShareV2({
                      url: `/news-and-articles/${news.Url}`,
                      title: news.Title,
                    })
                  }
                  pressScale={0.97}
                  className="text-sm flex items-center gap-2"
                >
                  <Share2 size={16} />
                  <span>Share</span>
                </Btn>
              </div>

              {/* <div className="border-b border-gray-2 pt-1.5 mb-1.5"> </div> */}

              <div>
                {/* <h3 className="lg:text-xl text-purple-3 font-semibold text-lg leading-snug mb-2 group-hover:underline cursor-pointer line-clamp-2">
                  {news.Title}
                </h3> */}
                <h2 className="lg:text-xl text-purple-3 font-semibold text-lg leading-snug mb-2 group-hover:underline cursor-pointer line-clamp-2">
                  {news.Title}
                </h2>
              </div>

              <p className="text-black-2 text-base leading-relaxed line-clamp-3">
                {news.ShortDescription}
              </p>
            </div>
          </Btn>
        ))}
      </div>
    </div>
  );
};

export default NewsCards;

// const posts = [
//   {
//     date: "Sep 13, 2024",
//     image: "/news-article/card-1.webp",
//     title:
//       "Indian Government Tightens Sugar Sector Rules with Revised Control Order for Transparency",
//     description:
//       "The Stopping Home Office Work’s Unproductive Problems (SHOW UP, get it?) Act of 2023 passed the Republican-majority US House of Representatives...",
//     slug: "sugar-sector-rules-update",
//   },
//   {
//     date: "Sep 13, 2024",
//     image: "/news-article/card-2.webp",
//     title:
//       "Tech Giants Announce Major Investments in Renewable Energy Initiatives",
//     description:
//       "The Stopping Home Office Work’s Unproductive Problems (SHOW UP, get it?) Act of 2023 passed the Republican-majority US House of Representatives...",
//     slug: "sugar-sector-rules-update",
//   },
//   {
//     date: "Sep 13, 2024",
//     image: "/news-article/card-3.webp",
//     title: "Global Coffee Prices Surge as Brazil Faces Production Challenges",
//     description:
//       "The Stopping Home Office Work’s Unproductive Problems (SHOW UP, get it?) Act of 2023 passed the Republican-majority US House of Representatives...",
//     slug: "sugar-sector-rules-update",
//   },
//   // Add 3 more cards here when ready
// ];
