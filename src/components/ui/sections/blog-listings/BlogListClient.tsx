"use client";

import CustomPagination from "@/components/ui/common/CustomPagination";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import BlogListingBanner from "@/components/ui/sections/blog-listings/Banner";
import LatestBlogCarousel from "@/components/ui/sections/blog-listings/BlogCarousel";
import BlogList from "@/components/ui/sections/blog-listings/BlogList";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import {
  convertDataToBlogList,
  isArrayValidAndNotEmpty,
} from "@/utils/helpers";
import React, { useState } from "react";
import { BlogContent } from "@/app/(site)/(public)/blogs/page";

interface Props {
  latestBlogs: BlogContent[];
  h1Text: string;
  breadCrumb: string;
}

const DEFAULT_PAGE_SIZE = 9;

function BlogListClient({ latestBlogs, h1Text, breadCrumb }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [blogList, setBlogList] = useState<BlogContent[]>([]);
  const [isLoading, setIsloading] = useState(true);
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

  return (
    <>
      <div>
        <BlogListingBanner
          blogsListRef={blogsListRef}
          h1Text={h1Text}
          breadCrumb={breadCrumb}
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />

        {isArrayValidAndNotEmpty(latestBlogs) && (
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
          <div className="h-[200px] flex items-center justify-center">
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

export default BlogListClient;
