"use client";
import Banner from "./Banner";
import Packaging from "../report-center/Packaging";
import PriceTrendList from "./PriceTrendList";
import React from "react";
import { Price_Trend_Product_TYPE } from "@/types";
import CustomPagination from "../../common/CustomPagination";
import { loadProducts } from "@/utils/api.helpers";

interface IndustryWiseFilterReportsResponse {
  ok: boolean;
  package: {
    name: string;
    image: string;
    description: string;
    breadcrumb: string;
  };
  body: {
    category_id: string;
    search_text: string;
  };
  // productsData: Price_Trend_Product_TYPE[];
}

interface Props {
  slug?: string;
  response: IndustryWiseFilterReportsResponse;
}

const DEFAULT_PAGE_SIZE = 20;

function PriceTrendContainer(props: Props) {
  const {
    response: {
      package: { name, image, description, breadcrumb },
      // productsData: products = [],
    },
  } = props;

  const [productList, setProductList] = React.useState<
    Price_Trend_Product_TYPE[]
  >([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);
  const controllerRef = React.useRef<AbortController | null>(null);
  const productListRef = React.useRef<HTMLDivElement>(null);

  const fetchProducts = React.useCallback(
    async (currentPage: number, currentPageSize: number) => {
      setIsLoading(true);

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
          search_text: "",
        };

        const response = await loadProducts(apiBody, apiParams, signal);
        if (signal.aborted) return;

        if (response && response?.statusCode === 200) {
          const { products, totalPages } = response;
          setProductList(products);
          setTotalPages(totalPages);
        } else {
          setProductList([]);
          setTotalPages(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching products:", err);
        setProductList([]);
        setTotalPages(0);
      } finally {
        setIsLoading(false);
      }
    },
    [setIsLoading, setTotalPages],
  );

  React.useEffect(() => {
    fetchProducts(page, pageSize);
  }, [page, pageSize, fetchProducts]);

  
  return (
    <>
      <Banner h1Text={name} breadcrumb={breadcrumb} />
      <Packaging h2Text={name} image={image} description={description} />
      {/* {isReportsValid} */}
      <PriceTrendList ref={productListRef} products={productList} isLoading={isLoading} />
      {totalPages !== 0 && (
        <div className="mb-[50px] stn-pad-x relative z-1 flex items-center justify-center gap-4 text-sm text-gray-700">
          <CustomPagination
            page={page}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={[20, 50, 100, 200, 500]}
            onPageChange={(newPage) => {
              setIsLoading(true);
              setPage(newPage);
            }}
            onPageSizeChange={(newSize) => {
              setIsLoading(true);
              setPageSize(newSize);
              setPage(1); // Reset page when pageSize changes
            }}
          />
        </div>
      )}
    </>
  );
}

export default PriceTrendContainer;

            // const isReportsValid = isLoading ? isArrayValidAndNotEmpty(productList) ? (
            //   <>
            //     <PriceTrendList products={productList} />
            //   </>
            // ) : (
            //   <>
            //     <NoSearchResults className="my-[50px] text-center justify-center" />
            //   </>
            // ):(
            //   <><CustomLoader />
            //   </>
            // );