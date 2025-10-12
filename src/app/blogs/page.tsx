"use client";

import CustomPagination from "@/components/ui/common/CustomPagination";
// import Error1 from "@/components/ui/common/error/Error1";
import Loader1 from "@/components/ui/common/loader/Loader1";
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

const BLOGS = [
  {
    id: 1,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-1.webp",
  },
  {
    id: 2,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-2.webp",
  },
  {
    id: 3,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-3.webp",
  },
  {
    id: 4,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-4.webp",
  },
  {
    id: 5,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-5.webp",
  },
  {
    id: 6,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-6.webp",
  },
  {
    id: 7,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-4.webp",
  },
  {
    id: 8,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-5.webp",
  },
  {
    id: 9,
    headline: "What is Third-Party Risk-Management in Procurement?",
    content:
      "Procurement Resource understands the rigmarole and inconvenience of “practically” applying the strategies of third-party risk management in procurement. We have a team of experts who can help you with the same.",
    date: "2023-10-01",
    blogBgImage: "/blog-listing/blog-6.webp",
  },
];

const DEFAULT_PAGE_SIZE = 9;

const DUMMY_BLOGS = new Array(9).fill(BLOGS).flat();

function BlogListing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(0);
  // const [allBlogs, setAllBlogs] = useState<BlogContent[]>([]);
  const [blogList, setBlogList] = useState<BlogContent[]>([]);

  const [isLoading, setIsloading] = useState(true);
  // const [error, setError] = useState("");
  if (false) console.log(DUMMY_BLOGS);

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
        console.log(res, "res");
        const { data, totalPages } = res;
        const convertedData = convertDataToBlogList(data);
        setIsloading(false);
        // setAllBlogs(convertedData);
        setBlogList(convertedData);
        setTotalPages(totalPages);
      } else {
        setIsloading(false);
        setTotalPages(0);
        // setAllBlogs(DUMMY_BLOGS);
        // setBlogList(DUMMY_BLOGS.slice(0, DEFAULT_PAGE_SIZE));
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
          <Loader1 className="h-[60vh] flex items-center justify-center" />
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
