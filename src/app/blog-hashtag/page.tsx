"use client";

import BlogHashtagBanner from "@/components/ui/sections/blog-hashtag/Banner";
import BlogHashtagList from "@/components/ui/sections/blog-hashtag/BlogHashtagList";
import type { BlogHashtag } from "@/components/ui/sections/blog-hashtag/BlogHashtagList";
import { useState } from "react";

const dummyData = [
  {
  id: 1,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Global supply chains are being re-evaluated in light of recent disruptions, leading to a push for more localized production.",
  description:
    "This shift aims to enhance resilience against future shocks while also potentially reducing carbon footprints through shorter supply routes.",
  date: "2023-10-01",
},
  {
  id: 2,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "The energy sector is undergoing transformation, with renewable energy investments gaining momentum as the world shifts towards sustainability.",
  description:
    "Government incentives and technological innovations are driving this change, making clean energy solutions more accessible.",
  date: "2023-10-01",
},
  {
  id: 3,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "As the technology landscape evolves, cybersecurity remains a critical concern for businesses, prompting increased investment in protective measures.",
  description:
    "With the rise of remote work, companies are adapting to new threats, making cybersecurity solutions a priority in strategic planning.",
  date: "2023-10-01",
},
  {
  id: 4,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Real estate continues to be a resilient sector, with housing prices remaining steady despite rising interest rates.",
  description:
    "Experts suggest that limited housing supply and strong demand will keep the market buoyant for the foreseeable future.",
  date: "2023-10-01",
},
  {
  id: 5,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Cryptocurrency markets are witnessing volatility as regulatory scrutiny increases across multiple countries, affecting investor sentiment.",
  description:
    "This has prompted many to rethink their investment strategies, as traditional assets regain attention amid the crypto uncertainty.",
  date: "2023-10-01",
},
  {
  id: 6,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Analysts predict that silver will follow suit, benefitting from gold's rising popularity as a hedge against inflation.",
  description:
    "This trend is bolstered by strong industrial demand and growing applications in technology, which further stabilize silver prices.",
  date: "2023-10-01",
},
  {
  id: 7,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Recent trends show a surge in gold prices as the dollar weakens and global markets face uncertainty.",
  description:
    "Steadily due to increased demand from investors, who are now seeking gold as a safe investment during uncertain times in the market. Several factors, such as economic instability, global conflicts (including the",
  date: "2023-10-01",
},
  {
  id: 8,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Global supply chains are being re-evaluated in light of recent disruptions, leading to a push for more localized production.",
  description:
    "This shift aims to enhance resilience against future shocks while also potentially reducing carbon footprints through shorter supply routes.",
  date: "2023-10-01",
},
  {
  id: 9,
  blogBgImage: "/blog-hashtag/blog.webp",
  headline:
    "Global supply chains are being re-evaluated in light of recent disruptions, leading to a push for more localized production.",
  description:
    "This shift aims to enhance resilience against future shocks while also potentially reducing carbon footprints through shorter supply routes.",
  date: "2023-10-01",
},
];

// interface DummyData {
//   id: number;
//   blogBgImage: string;
//   headline: string;
//   description: string;
//   date: string;
// }

const blogHashtags: BlogHashtag[] = new Array(10).fill(dummyData).flat()
// map(
//   (_, i): BlogHashtag => ({
//     ...(dummyData as DummyData),
//     id: i + 1,
//   })
// );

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
