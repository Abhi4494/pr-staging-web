"use client";

import BlogHashtagBanner from "@/components/ui/sections/blog-hashtag/Banner";
import BlogHashtagList from "@/components/ui/sections/blog-hashtag/BlogHashtagList";
import type { BlogHashtag } from "@/components/ui/sections/blog-hashtag/BlogHashtagList";
import { useState } from "react";

const dummyData = {
  id: 1,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Global supply chains are being re-evaluated in light of recent disruptions, leading to a push for more localized production.",
  description:
    "This shift aims to enhance resilience against future shocks while also potentially reducing carbon footprints through shorter supply routes.",
  date: "2023-10-01",
};

interface DummyData {
  id: number;
  blogBgImage: string;
  headline: string;
  description: string;
  date: string;
}

const blogHashtags: BlogHashtag[] = new Array(100).fill(null).map(
  (_, i): BlogHashtag => ({
    ...(dummyData as DummyData),
    id: i + 1,
  })
);

const DEFAULT_PAGE_SIZE = 9;

function BlogHashtag() {
  const [blogHashtagsList, setBlogHashtagsList] = useState<BlogHashtag[]>(
    blogHashtags.slice(0, DEFAULT_PAGE_SIZE) || []
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(
    Math.ceil(blogHashtags.length / DEFAULT_PAGE_SIZE)
  );

  function handleSearchChange(value: string) {
    setSearchTerm(value);
    // Filter the blog list based on the search term
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const filteredBlogs = blogHashtags.filter(
      (blog) =>
        blog.headline.toLowerCase().includes(value.toLowerCase()) ||
        ("#" + blog.id).includes(value.toLowerCase())
    );
    // setBlogList(filteredBlogs.slice(0, pageSize));
    setBlogHashtagsList(filteredBlogs.slice(startIndex, endIndex));
    setTotalPages(Math.ceil(filteredBlogs.length / pageSize));
    // setPage(1); // Reset to first page on search
  }

  function handlePageChange(newPage: number) {
    setPage(newPage);
    // Fetch new blog list based on the new page
    // This is a placeholder; actual fetching logic would go here
    const filteredBlogs = blogHashtags.filter(
      (blog) =>
        blog.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ("#" + blog.id).includes(searchTerm.toLowerCase())
    );

    const startIndex = (newPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    setBlogHashtagsList(filteredBlogs.slice(startIndex, endIndex));
  }
  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
    const filteredBlogs = blogHashtags.filter(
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
    setBlogHashtagsList(filteredBlogs.slice(startIndex, endIndex));
  }

  return (
    <>
      <div className="space-y-6 mb-[50px]">
        <BlogHashtagBanner
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />
        <BlogHashtagList
          blogHashtagsList={blogHashtagsList}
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

export default BlogHashtag;
