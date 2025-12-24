import { useState, useEffect, useRef, useCallback } from "react";
import { SetState } from "@/types";
import { useDebounce } from "../useDebounce";
import { HashTagBlog } from "@/interfaces";
import { fetchBlogTagDetail } from "@/lib/common/api";

// Hook parameters interface
interface UseFetchProductsParams {
  page: number;
  pageSize: number;
  debounceMs?: number;
  setLoading: SetState<boolean>;
  setTotalPages: SetState<number>;
  query: string;
  tagUrl:string;
}

interface UseFetchProductsResult<T> {
  data: T[];
}

export function useFetchTagBlogs({
  page,
  pageSize,
  debounceMs = 300,
  setLoading,
  setTotalPages,
  query,
  tagUrl,
}: UseFetchProductsParams): UseFetchProductsResult<HashTagBlog> {
  const [data, setData] = useState<HashTagBlog[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchProducts = useCallback(
    async (currentPage: number, currentPageSize: number, query: string) => {
      setLoading(true);

      const controller = new AbortController();
      const signal = controller.signal;

      // Abort previous request if exists
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      controllerRef.current = controller;

      try {
        const apiParams = {
          page: currentPage,
          limit: currentPageSize,
        };
        const apiBody = {
          TagUrl: tagUrl,
          search_text: query,
        };

        const response = await fetchBlogTagDetail(apiBody, apiParams, signal);

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          const blogList = response.data.tag_articles;
          setData(blogList);
          setTotalPages(response.totalPages);
        } else {
          setData([]);
          setTotalPages(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Blogs:", err);
        setData([]);
        setTotalPages(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Debounced version of fetchProducts
  const debouncedFetch = useDebounce(fetchProducts, debounceMs);

  // Trigger fetch when dependencies change
  useEffect(() => {
    debouncedFetch(page, pageSize, query);
  }, [page, pageSize, debouncedFetch, query]);

  return {
    data,
  };
}
