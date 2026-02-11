"use client";

import CustomPagination from "@/components/ui/common/CustomPagination";
// import Error1 from "@/components/ui/common/error/Error1";
// import Loader1 from "@/components/ui/common/loader/Loader1";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import BlogListingBanner from "@/components/ui/sections/blog-listings/Banner";
import LatestBlogCarousel from "@/components/ui/sections/blog-listings/BlogCarousel";
import BlogList from "@/components/ui/sections/blog-listings/BlogList";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import {
  convertDataToBlogList,
  isArrayValidAndNotEmpty,
} from "@/utils/helpers";
import React, { useState } from "react";

// const blogList = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export type BlogContent = {
  id: number;
  headline: string;
  content: string;
  date: string;
  blogBgImage: string;
  Url: string;
  categoryName?: string;
};

const DEFAULT_PAGE_SIZE = 9;

function BlogListing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [blogList, setBlogList] = useState<BlogContent[]>([]);
  const [isLoading, setIsloading] = useState(true);
  const [latestBlogs, setLatestBlogs] = useState<BlogContent[]>([]);
  const [isCarouselLoading, setIsCarouselLoading] = useState(true);
  const blogsListRef = React.useRef<HTMLDivElement | null>(null);

  function handleSearchChange(value: string) {
    setSearchTerm(value);
  }

  function handlePageChange(newPage: number) {
    setPage(newPage);
  }

  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
  }

  React.useEffect(() => {
    setIsloading(true);
    fetchBlogsList({
      page,
      limit: pageSize,
      search_text: searchTerm,
    }).then((res) => {
      // setError("");
      if (res.statusCode === 200) {
        const { data, totalPages } = res;
        const convertedData = convertDataToBlogList(data);
        setIsloading(false);
        setBlogList(convertedData);
        setTotalPages(totalPages);
      } else {
        setIsloading(false);
        setTotalPages(0);
        setBlogList([]);
      }
    });
  }, [page, pageSize, searchTerm]);

  React.useEffect(() => {
    setIsCarouselLoading(true);
    fetchBlogsList({
      page: 1,
      limit: 3,
      search_text: "",
    }).then((res) => {
      // setError("");
      if (res.statusCode === 200) {
        const { data } = res;
        const convertedData = convertDataToBlogList(data);
        setIsCarouselLoading(false);
        setLatestBlogs(convertedData);
      } else {
        setIsCarouselLoading(false);
        setBlogList([]);
      }
    });
  }, []);

  const apiBody = {
    slug: "blogs",
  };

  const defaultH1Text = "Blogs";
  const defaultBreadCrumb = "Blogs";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <>
      <div>
        <BlogListingBanner
          blogsListRef={blogsListRef}
          h1Text={h1Text || defaultH1Text}
          breadCrumb={breadCrumb || defaultBreadCrumb}
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />

        {!isCarouselLoading && isArrayValidAndNotEmpty(latestBlogs) && (
          <LatestBlogCarousel blogs={latestBlogs} />
        )}

        {!isLoading ? (
          <BlogList
            blogsListRef={blogsListRef}
            blogList={blogList}
            page={page}
            pageSize={pageSize}
            totalPages={totalPages}
            handlePageChange={handlePageChange}
            handlePageSizeChange={handlePageSizeChange}
          />
        ) : (
          <div className="h-[60vh] flex items-center justify-center">
            <CustomLoader />
          </div>
        )}
        {totalPages !== 0 && (
          <div className="flex justify-center items-center py-4">
            <CustomPagination
              page={page || 1}
              totalPages={totalPages || 1}
              pageSize={pageSize || 6}
              onPageChange={(newPage) => handlePageChange?.(newPage)}
              onPageSizeChange={(newSize) => handlePageSizeChange?.(newSize)}
              pageSizeOptions={[6, 9, 15, 30]}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default BlogListing;
