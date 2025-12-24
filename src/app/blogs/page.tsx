"use client";

import CustomPagination from "@/components/ui/common/CustomPagination";
// import Error1 from "@/components/ui/common/error/Error1";
// import Loader1 from "@/components/ui/common/loader/Loader1";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import BlogListingBanner from "@/components/ui/sections/blog-listings/Banner";
import BlogList from "@/components/ui/sections/blog-listings/BlogList";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import { convertDataToBlogList } from "@/utils/helpers";
import React, { useState } from "react";

// const blogList = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export type BlogContent = {
  id: number;
  headline: string;
  content: string;
  date: string;
  blogBgImage: string;
  Url: string;
};

const DEFAULT_PAGE_SIZE = 9;

function BlogListing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [blogList, setBlogList] = useState<BlogContent[]>([]);
  const [isLoading, setIsloading] = useState(true);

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
        // console.log(res, "res");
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
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />
        {!isLoading ? (
          <BlogList
            blogList={blogList}
            page={page}
            pageSize={pageSize}
            totalPages={totalPages}
            handlePageChange={handlePageChange}
            handlePageSizeChange={handlePageSizeChange}
          />
        ) : (
          <div className="h-[60vh] flex items-center justify-center" >
            <CustomLoader/>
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
