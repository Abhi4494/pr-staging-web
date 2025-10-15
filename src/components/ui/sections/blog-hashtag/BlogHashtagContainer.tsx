"use client";

import { useRef, useState } from "react";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import BlogTagList from "./BlogTagListing";
import HashtagBanner from "./HashTagBanner";
import { useFetchTagBlogs } from "@/hooks/blogs/useHashTagBlog";
import { Category } from "@/interfaces";
import { API_BLOG_TYPE, REF, SetState } from "@/types";
import CustomPagination from "../../common/CustomPagination";

type Props = {
  slug: string;
  tag: Category;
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
  data: API_BLOG_TYPE[];
  blogTagRef: REF<HTMLDivElement | null>;
  handleBlogTagRef: (action:string)=>void;
};

const DEFAULT_PAGE_SIZE = 9;

export const [BlogTagProvider, useBlogHashTagProps] = createPropsContext<
  Props & AdditionalProps
>();

function BlogHashtagContainer(props: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(0);

  const blogTagRef = useRef<HTMLDivElement | null>(null);

  function handleBlogTagRef(action: string) {
    if (!blogTagRef.current) return;
    const sectionRef = blogTagRef.current;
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

  const { data } = useFetchTagBlogs({
    page,
    pageSize,
    debounceMs: 300,
    setLoading: setIsLoading,
    setTotalPages,
    query: searchTerm,
    tagId: props.tag.CategoryId,
  });

  console.log(searchTerm, "se")

  return (
    <>
      <BlogTagProvider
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
          blogTagRef,
          handleBlogTagRef
        }}
      >
        <HashtagBanner />
        <BlogTagList />
        {totalPages !== 0 && (
          <div className="flex justify-center items-center py-6">
            <CustomPagination
              page={page}
              totalPages={totalPages} // Example total pages, adjust as needed
              pageSize={pageSize || 9} // Example page size, adjust as needed
              onPageChange={(newPage) => {
                setPage(newPage);
                handleBlogTagRef("scrollIntoView");
              }}
              onPageSizeChange={(newSize) => {
                setPageSize(newSize);
                setPage(1);
                handleBlogTagRef("scrollIntoView");
              }}
              pageSizeOptions={[9, 15, 30]}
            />
          </div>
        )}
      </BlogTagProvider>
    </>
  );
}

export default BlogHashtagContainer;
