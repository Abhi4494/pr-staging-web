"use client";

import React from "react";
// import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";

// const newsItems = [
//   {
//     id: 1,
//     image: "/price-trend-products/assistance-from-experts.webp", // Replace with actual image paths
//     title:
//       "Keep your customers in the loop with live chat\nKeep your customers in the loop with live chat\nKeep your customers in the loop with live chat",
//   },
//   {
//     id: 2,
//     image: "/price-trend-products/assured-quality.webp",
//     title:
//       "Keep your customers in the loop with live chat\nKeep your customers in the loop with live chat\nKeep your customers in the loop with live chat",
//   },
//   {
//     id: 3,
//     image: "/price-trend-products/client-satisfaction.webp",
//     title:
//       "Keep your customers in the loop with live chat\nKeep your customers in the loop with live chat\nKeep your customers in the loop with live chat",
//   },
// ];

const RelatedNews = () => {
  const { articleList, staticWords } = usePriceTrendProduct();

  if (!(articleList && articleList?.length > 0)) return null;

  const newsItems = articleList.map((article) => {
    return {
      id: article.ArticleID,
      title: article.Title,
      url: article.Url,
      description: article.ShortDescription,
      cardImage: article.CardImage,
      bannerImage: article.BannerImage,
      date: article.PublishedDate,
    };
  });

  return (
    <section className="stn-pad-x md:py-14 py-8 text-justify">
      <div className="flex justify-between items-center mb-4 md:mb-8">
        <h2 className="stn-h2 text-purple-1">{staticWords?.related_news || "Related News"}</h2>
        <Btn
          href="/news-and-articles"
          pressScale={0.97}
          className="border border-purple-1 text-purple-1 text-base font-medium px-4 py-2 rounded-md hover:bg-purple-2  hover:text-white transition flex items-center gap-1"
        >
          {staticWords?.view_all || "View All"}
          <ArrowUpRight className="w-5 h-5" />
        </Btn>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-2 lg:grid-cols-3 gap-5">
        {newsItems.map((item) => (
          <Btn
            href={`/news-and-articles/${item.url}`}
            key={item.id}
            pressScale={0.98}
            className="block rounded-lg bg-gray-1 shadow-sm  p-3 hover:shadow-md transition"
          >
            <div className="relative w-full h-48 rounded-md overflow-hidden">
              <ImageComp
                src={item.cardImage}
                alt={`News ${item.id}`}
                // layout="fill"
                className="rounded-md object-cover"
              />
            </div>
            <p className="text-base text-purple-1 mt-3 whitespace-pre-line leading-relaxed">
              {item.title}
            </p>
          </Btn>
        ))}
      </div>
    </section>
  );
};

export default RelatedNews;
