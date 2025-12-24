"use client";

import {
  HashTagArticle,
  HashTagNewsDetail,
  HashTagNewsShortDetail,
} from "@/interfaces";
import { REF, SetState } from "@/types";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import { useRef, useState } from "react";
import HashtagBanner from "./HashTagBanner";
import { useHashTagNewsArticle } from "@/hooks/news-and-article/useHashTagNewsArticle";
import NewsArticleTagList from "./NewsArticleTagListing";
import CustomPagination from "../../common/CustomPagination";

type Props = {
  slug: string;
  tag?: HashTagNewsDetail | null;
  hashTag: HashTagNewsShortDetail;
  totalArticles?: number;
};

type AdditionalProps = {
  searchTerm: string;
  setSearchTerm: SetState<string>;
  isLoading: boolean;
  setIsLoading: SetState<boolean>;
  page: number;
  setPage: SetState<number>;
  pageSize: number;
  setPageSize: SetState<number>;
  totalPages: number;
  setTotalPages: SetState<number>;
  data: HashTagArticle[];
  newsArticleTagRef: REF<HTMLDivElement | null>;
  handleNewsArticleTagRef: (action: string) => void;
};

const DEFAULT_PAGE_SIZE = 9;

export const [NewsArticleTagProvider, useNewsArticalHashTagProps] =
  createPropsContext<Props & AdditionalProps>();

function NewsArticleHashTagContainer(props: Props) {
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(0);

  const newsArticleTagRef = useRef<HTMLDivElement | null>(null);

  function handleNewsArticleTagRef(action: string) {
    if (!newsArticleTagRef.current) return;
    const sectionRef = newsArticleTagRef.current;
    switch (action) {
      case "scrollIntoView":
        sectionRef.scrollIntoView({
          block: "start",
          behavior: "instant",
        });
        break;
      default:
        break;
    }
  }

  const { data } = useHashTagNewsArticle({
    page,
    pageSize,
    debounceMs: 300,
    setLoading: setIsLoading,
    setTotalPages,
    query: searchTerm,
    tagUrl: props.slug
  });

  const showPagination =
    !props.totalArticles || props.totalArticles > DEFAULT_PAGE_SIZE;

  return (
    <>
      <NewsArticleTagProvider
        {...{
          ...props,
          searchTerm,
          setSearchTerm,
          isLoading,
          setIsLoading,
          data,
          totalPages,
          setTotalPages,
          page,
          setPage,
          pageSize,
          setPageSize,
          newsArticleTagRef,
          handleNewsArticleTagRef,
        }}
      >
        <HashtagBanner />
        <NewsArticleTagList className={!showPagination ? "mb-12" : ""} />
        {totalPages !== 0 && showPagination && (
          <div className="flex justify-center items-center py-6">
            <CustomPagination
              page={page}
              totalPages={totalPages} // Example total pages, adjust as needed
              pageSize={pageSize || 9} // Example page size, adjust as needed
              onPageChange={(newPage) => {
                setPage(newPage);
                handleNewsArticleTagRef("scrollIntoView");
              }}
              onPageSizeChange={(newSize) => {
                setPageSize(newSize);
                setPage(1);
                handleNewsArticleTagRef("scrollIntoView");
              }}
              pageSizeOptions={[9, 15, 30]}
            />
          </div>
        )}
      </NewsArticleTagProvider>
    </>
  );
}

export default NewsArticleHashTagContainer;
