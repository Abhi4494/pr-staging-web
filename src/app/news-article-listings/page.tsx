"use client";

import ArticleCard from "@/components/ui/sections/news-article-listings/ArticleCard";
import Banner from "@/components/ui/sections/news-article-listings/Banner";
import React from "react";

const NewsArticleListings = () => {
  return (
    <div className="relative">
      <Banner />
      <div className="stn-pad-x relative z-11">
        <ArticleCard />
      </div>
    </div>
  );
};

export default NewsArticleListings;
