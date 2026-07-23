"use client";

import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import ArticleCard from "@/components/ui/sections/news-article-listings/ArticleCard";
import Banner from "@/components/ui/sections/news-article-listings/Banner";
import React from "react";

const NewsArticleListings = () => {
  return (
    <SearchProvider>
      <div className="relative">
        <Banner />
        <div className="stn-pad-x relative z-11">
          <ArticleCard />
        </div>
      </div>
    </SearchProvider>
  );
};

export default NewsArticleListings;
