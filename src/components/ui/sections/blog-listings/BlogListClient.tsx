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
// see note 1
import { SearchDropdownItem } from "@/components/ui/common/SearchWithSuggestions";
import { useDebounce } from "@/hooks/useDebounce";

const SEARCH_SUGGESTIONS_MIN_CHARS = 3;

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
  // see note 1
  const [suggestions, setSuggestions] = useState<SearchDropdownItem[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  // see note 3
  const suggestionsRequestIdRef = React.useRef(0);

  function handleSearchChange(value: string) {
    setSearchTerm(value);
  }

  const fetchSuggestions = useDebounce(async (value: string) => {
    const requestId = ++suggestionsRequestIdRef.current;
    setSuggestionsLoading(true);
    const res = await fetchBlogsList({
      page: 1,
      search_text: value,
    });
    if (requestId !== suggestionsRequestIdRef.current) return;
    if (res.statusCode === 200 && res.data) {
      setSuggestions(
        res.data.map((blog: { BlogID: string; Title: string; Url: string }) => ({
          id: blog.BlogID,
          name: blog.Title,
          link: `/blog/${blog.Url}`,
        })),
      );
    } else {
      setSuggestions([]);
    }
    setSuggestionsLoading(false);
  }, 300);

  React.useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length < SEARCH_SUGGESTIONS_MIN_CHARS) {
      setSuggestions([]);
      return;
    }
    fetchSuggestions(trimmed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  function handlePageChange(newPage: number) {
    setPage(newPage);
  }

  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
  }

  // see note 2
  const debounceFetchBlogList = useDebounce(
    (currentPage: number, currentPageSize: number, search: string) => {
      setIsloading(true);
      fetchBlogsList({
        page: currentPage,
        limit: currentPageSize,
        search_text: search,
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
    },
    300,
  );

  React.useEffect(() => {
    debounceFetchBlogList(page, pageSize, searchTerm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
          searchSuggestions={suggestions}
          searchSuggestionsLoading={suggestionsLoading}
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

/* NOTES

[1] Search suggestions dropdown (2026-09-09) — the live "type → white box of
matching results appears below the input" behaviour, matching the RD listing
pages (reports, resource-center, industrial-products-list, via
`BrowseByCategoryV2`'s built-in dropdown) and the identical wiring just added
to the News & Articles listing banner. Independent, debounced 300ms call to
the same `fetchBlogsList` endpoint the main grid already uses — no `limit`
passed (backend default page size), kept separate from the grid's own fetch
above (different purpose: preview + direct navigation vs. the full paginated
list). Each
suggestion links straight to `/blog/<Url>` (singular — the detail route,
`/blogs` is the listing). See `common/SearchWithSuggestions.tsx` for the
dropdown component itself.

[3] Stale-response guard (2026-09-09) — the suggestions fetch is debounced
but not aborted, so a slow response for an earlier keystroke could resolve
after a faster one for a later keystroke and overwrite its (correct)
results. `suggestionsRequestIdRef` tags each call and drops the result if a
newer call has since started, mirroring the abort-based guard already used
by the equivalent news listing dropdown (`news-article-listings/Banner.tsx`).

[2] Main grid fetch debounce (2026-09-09) — this grid effect also runs on
every `searchTerm` keystroke (not just page/pageSize), and previously fired
`fetchBlogsList` un-debounced, i.e. once per keystroke rather than once per
pause. Wrapped in the same `useDebounce`/300ms used by the suggestions
fetch above and already used by the equivalent news listing grid fetch
(`ArticleCard.tsx`'s `debounceNewsAndArticles`), so typing now costs at
most 2 requests per pause (dropdown + grid) instead of 2 per keystroke.
Flagged as reversible: this and the whole suggestions-dropdown feature may
be rolled back later per user note (2026-09-09) — revert = drop
`SearchWithSuggestions.tsx`, this hook wrapper, and the prop threading in
this file + both Banner.tsx files.

*/
