import { useState, useEffect, useRef, useCallback } from "react";
import { SetState } from "@/types";
import { useDebounce } from "../useDebounce";
import { fetchPressReleases } from "@/lib/press-release/api";
import { PressRelease } from "@/interfaces";

// Hook parameters interface
interface UseFetchProductsParams {
  page: number;
  pageSize: number;
  debounceMs?: number;
  setLoading: SetState<boolean>;
  setTotalPages: SetState<number>;
}

interface UseFetchProductsResult<T> {
  data: T[];
}

export function useFetchPressReleases({
  page,
  pageSize,
  debounceMs = 300,
  setLoading,
  setTotalPages,
}: UseFetchProductsParams): UseFetchProductsResult<PressRelease> {
  const [data, setData] = useState<PressRelease[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchProducts = useCallback(
    async (currentPage: number, currentPageSize: number) => {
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

        const response = await fetchPressReleases(apiParams, signal);

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          setData(response.data);
          setTotalPages(response.totalPages);
        } else {
          setData([]);
          setTotalPages(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Press Releases:", err);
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
    debouncedFetch(page, pageSize);
  }, [page, pageSize, debouncedFetch]);

  return {
    data,
  };
}
