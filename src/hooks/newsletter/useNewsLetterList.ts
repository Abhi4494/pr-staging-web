import { useState, useEffect, useRef, useCallback } from "react";
import { SetState } from "@/types";
import { NewsletterItem } from "@/interfaces";
import { fetchNewsLetter } from "@/lib/newsletter/api";

interface UseFetchNewsLettersParams {
  page: number;
  pageSize: number;
  setLoading: SetState<boolean>;
  setTotalPages: SetState<number>;
  setTotalItems: SetState<number>;
  query?: string;
  commodityType?: string;
  month?: string;
  year?: string;
}

interface UseFetchNewsLettersResult {
  data: NewsletterItem[];
}

export function useFetchNewsLetters({
  page,
  pageSize,
  query = "",
  commodityType = "",
  month = "",
  year = "",
  setLoading,
  setTotalPages,
  setTotalItems,
}: UseFetchNewsLettersParams): UseFetchNewsLettersResult {
  const [data, setData] = useState<NewsletterItem[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(
    async (currentPage: number, currentPageSize: number) => {
      setLoading(true);

      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      const controller = new AbortController();
      controllerRef.current = controller;
      const signal = controller.signal;

      try {
        const body = {
          search_text: query,
          commodity_type: commodityType,
          month,
          year,
        };

        const params = {
          page: currentPage,
          limit: currentPageSize,
        };

        const response = await fetchNewsLetter(body, params, signal);
        if (signal.aborted) return;

        if (response?.statusCode === 200 && Array.isArray(response.data)) {
          setData((prev) =>
            currentPage === 1 ? response.data : [...prev, ...response.data]
          );
          setTotalPages(response.totalPages ?? 1);
          setTotalItems(response.totalItems ?? 0);
        }
      } catch (err) {
        if (signal.aborted) return;
        console.error("Error fetching newsletters:", err);
      } finally {
        setLoading(false);
      }
    },
    [query, commodityType, month, year, setLoading, setTotalPages]
  );

  useEffect(() => {
    fetchData(page, pageSize);
  }, [page, pageSize, fetchData]);

  return { data };
}
