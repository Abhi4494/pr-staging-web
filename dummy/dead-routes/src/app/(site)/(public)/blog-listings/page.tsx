"use client";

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
  categoryName?: string;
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
  const [totalPages, setTotalPages] = useState<number>(1);
  // const [allBlogs, setAllBlogs] = useState<BlogContent[]>([]);
  const [blogList, setBlogList] = useState<BlogContent[]>([]);

  const [isLoading, setIsloading] = useState(true);
  // const [error, setError] = useState("");

  function handleSearchChange(value: string) {
    setSearchTerm(value);
    // Filter the blog list based on the search term
    // const startIndex = (page - 1) * pageSize;
    // const endIndex = startIndex + pageSize;
    // const filteredBlogs = allBlogs?.filter(
    //   (blog) =>
    //     blog.headline.toLowerCase().includes(value.toLowerCase())
    // );
    // // setBlogList(filteredBlogs.slice(0, pageSize));
    // setTotalPages(Math.ceil((filteredBlogs?.length ?? 1 )/ pageSize));
    // setBlogList(filteredBlogs?.slice(startIndex, endIndex));
    // setPage(1); // Reset to first page on search
  }

  function handlePageChange(newPage: number) {
    setPage(newPage);
    // Fetch new blog list based on the new page
    // This is a placeholder; actual fetching logic would go here
    // const filteredBlogs = allBlogs?.filter(
    //   (blog) =>
    //     blog.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //     ("#" + blog.id).includes(searchTerm.toLowerCase())
    // );

    // const startIndex = (newPage - 1) * pageSize;
    // const endIndex = startIndex + pageSize;
    // setBlogList(filteredBlogs?.slice(startIndex, endIndex));
  }

  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
    // const filteredBlogs = allBlogs?.filter(
    //   (blog) =>
    //     blog.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //     ("#" + blog.id).includes(searchTerm.toLowerCase())
    // );
    // // Adjust the current  page if it exceeds the new total pages
    // const newTotalPages = Math.ceil((filteredBlogs?.length ?? 1) / newSize);
    // setTotalPages(newTotalPages);
    // setPage(1); // Reset to page 1
    // // Fetch new blog list based on the new page size
    // const startIndex = 0;
    // const endIndex = startIndex + newSize;
    // setBlogList(filteredBlogs?.slice(startIndex, endIndex));
  }

  React.useEffect(() => {
    fetchBlogsList({
      page,
      limit: pageSize,
      search_text: searchTerm
    }).then((res) => {
      // setError("");
      if (res.statusCode === 200) {
        console.log(res, "res");
        const { data, totalPages, } = res;
        const convertedData = convertDataToBlogList(data);
        setIsloading(false);
        // setAllBlogs(convertedData);
        setBlogList(convertedData);
        setTotalPages(totalPages);
      } else {
        setIsloading(false);
        setTotalPages(1);
        // setAllBlogs(DUMMY_BLOGS);
        setBlogList(DUMMY_BLOGS.slice(0, DEFAULT_PAGE_SIZE));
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
          <Loader1 />
        )}
      </div>
    </>
  );
}

export default BlogListing;
