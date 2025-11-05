import { useState, useEffect, useRef, useCallback } from "react";
import { Option, SetState } from "@/types";
import { loadProducts } from "@/utils/api.helpers";

interface UseFetchPriceTrendProductsParams {
  page: number;
  pageSize: number;
  setLoading: SetState<boolean>;
  setTotalPages: SetState<number>;
  query: string;
}

interface UseFetchPriceTrendProductsResult<T> {
  data: T[];
}

export function useFetchPriceTrendProducts({
  page,
  pageSize,
  query = "",
  setLoading,
  setTotalPages,
}: UseFetchPriceTrendProductsParams): UseFetchPriceTrendProductsResult<Option> {
  const [data, setData] = useState<Option[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchProducts = useCallback(
    async (currentPage: number, currentPageSize: number, query: string) => {
      setLoading(true);

      // Only abort if same page is being refetched
      if (controllerRef.current && page === currentPage) {
        controllerRef.current.abort();
      }

      const controller = new AbortController();
      controllerRef.current = controller;
      const signal = controller.signal;

      try {
        const apiParams = {
          page: currentPage,
          limit: currentPageSize,
        };

        const apiBody = {
          product_type: "price-trend",
          category_id: "",
          search_text: query,
        };

        const response = await loadProducts(apiBody, apiParams, signal);
        if (signal.aborted) return;

        if (response?.statusCode === 200) {
          const { products, totalPages } = response;
          const mappedProducts = products.map(
            (product: { id: number; name: string }) => ({
              id: product.id,
              label: product.name,
              value: product.name,
            })
          );

          // ✅ Append or replace based on page number
          setData((prev) =>
            currentPage === 1 ? mappedProducts : [...prev, ...mappedProducts]
          );

          setTotalPages(totalPages);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setTotalPages]
  );

  useEffect(() => {
    fetchProducts(page, pageSize, query);
  }, [query, page, pageSize, fetchProducts]);

  return { data };
}
