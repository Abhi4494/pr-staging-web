"use client";

import BlogListingBanner from "@/components/ui/sections/blog-listings/Banner";
import BlogList from "@/components/ui/sections/blog-listings/BlogList";
import { useState } from "react";

// const blogList = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export type BlogContent = {
  id: number;
  headline: string;
  content: string;
  date: string;
  blogBgImage: string;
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
  const [totalPages, setTotalPages] = useState(
    Math.ceil(DUMMY_BLOGS.length / DEFAULT_PAGE_SIZE)
  );
  const [blogList, setBlogList] = useState(
    DUMMY_BLOGS.slice(0, DEFAULT_PAGE_SIZE)
  );

  function handleSearchChange(value: string) {
    setSearchTerm(value);
    // Filter the blog list based on the search term
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const filteredBlogs = DUMMY_BLOGS.filter(
      (blog) =>
        blog.headline.toLowerCase().includes(value.toLowerCase()) ||
        ("#" + blog.id).includes(value.toLowerCase())
    );
    // setBlogList(filteredBlogs.slice(0, pageSize));
    setBlogList(filteredBlogs.slice(startIndex, endIndex));
    setTotalPages(Math.ceil(filteredBlogs.length / pageSize));
    // setPage(1); // Reset to first page on search
  }

  function handlePageChange(newPage: number) {
    setPage(newPage);
    // Fetch new blog list based on the new page
    // This is a placeholder; actual fetching logic would go here
    const filteredBlogs = DUMMY_BLOGS.filter(
      (blog) =>
        blog.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ("#" + blog.id).includes(searchTerm.toLowerCase())
    );

    const startIndex = (newPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    setBlogList(filteredBlogs.slice(startIndex, endIndex));
  }
  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
    const filteredBlogs = DUMMY_BLOGS.filter(
      (blog) =>
        blog.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ("#" + blog.id).includes(searchTerm.toLowerCase())
    );
    // Adjust the current  page if it exceeds the new total pages
    const newTotalPages = Math.ceil(filteredBlogs.length / newSize);
    setTotalPages(newTotalPages);
    setPage(1); // Reset to page 1
    // Fetch new blog list based on the new page size
    const startIndex = 0;
    const endIndex = startIndex + newSize;
    setBlogList(filteredBlogs.slice(startIndex, endIndex));
  }

  return (
    <>
      <div>
        <BlogListingBanner
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />
        <BlogList
          blogList={blogList}
          page={page}
          pageSize={pageSize}
          totalPages={totalPages}
          handlePageChange={handlePageChange}
          handlePageSizeChange={handlePageSizeChange}
        />
      </div>
    </>
  );
}

export default BlogListing;
