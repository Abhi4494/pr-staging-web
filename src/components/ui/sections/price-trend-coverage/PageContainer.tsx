"use client";

import BrowseIndustry, {
  Industry,
} from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
import SearchSection from "@/components/ui/sections/price-trend-coverage/SearchSection";
import PriceTrendCoverageBanner from "@/components/ui/sections/price-trend-coverage/Banner";
import Coverage from "@/components/ui/sections/price-trend-coverage/Coverage";
import OurMethod from "@/components/ui/sections/price-trends/OurMethod";
import { CSSProperties, useEffect, useRef, useState, useCallback } from "react";
import ProductList from "@/components/ui/sections/price-trend-coverage/ProductList";
import { loadIndustries, loadProducts } from "@/utils/api.helpers";
import { Price_Trend_Product_TYPE } from "@/types";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { useDebounce } from "@/hooks/useDebounce";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";
import { useSearchParams } from "next/navigation";
import { StaticPageData } from "@/interfaces";

type Product = Price_Trend_Product_TYPE;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

const DEFAULT_PAGE_SIZE = 100;

export default function PageContainer({ h1Text, breadCrumb }: StaticPageData) {
  const defaultH1Text = "Price Trend Coverage";
  const defaultBreadCrumb = "Resource Center";

  const searchParams = useSearchParams();
  const categoryId = searchParams.get("cat");

  const [searchTerm, setSearchTerm] = useState("");
  const [industryList, setIndustryList] = useState<Industry[]>([]);
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const [productList, setProductList] = useState<Product[]>([]);
  const [displayIndustry, setDisplayIndustry] = useState("show");
  const [isIndustryLoading, setIsIndustryLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const controllerRef = useRef<AbortController | null>(null);

  const [loading, setLoading] = useState(true);

  const productListRef = useRef<HTMLDivElement>(null);

  const handleIndustryFilter = useCallback(
    async (id: number, name: string, isActive: boolean) => {
      setLoading(true);
      setIndustryList((prev) =>
        prev.map((industry) => ({
          ...industry,
          isActive: industry.id === id ? isActive : false,
        })),
      );
      setActiveIndustry(isActive ? id : null);
      setPage(1);

      handleScrollIntoView(productListRef, "start", "smooth", "start");
    },
    [],
  );

  const fetchPriceTrendProducts = useDebounce(
    async (
      currentPage: number,
      pageSize: number,
      industry: number | null,
      search?: string,
    ) => {
      setLoading(true);
      const apiParams = {
        page: currentPage,
        limit: pageSize,
      };
      const apiBody = {
        product_type: "price-trend",
        category_id: !!industry ? industry : "",
        search_text: search ?? "",
      };
      const controller = new AbortController();
      const signal = controller.signal;

      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      controllerRef.current = controller;
      const response = await loadProducts(apiBody, apiParams, signal);
      if (response && response.statusCode === 200) {
        const { products, totalPages } = response;
        setProductList(products);
        setTotalPages(totalPages);
        setLoading(false);
      } else {
        setProductList([]);
        setLoading(false);
        setTotalPages(0);
      }
    },
    300,
  );

  useEffect(() => {
    const loadInitialData = async () => {
      setIsIndustryLoading(true);
      setLoading(true);

      const categoryIdNumber = categoryId ? Number(categoryId) : null;

      const [industriesRes, productsRes] = await Promise.allSettled([
        loadIndustries(),
        loadProducts(
          {
            product_type: "price-trend",
            category_id: categoryIdNumber || "",
            search_text: "",
          },
          {
            page: 1,
            limit: DEFAULT_PAGE_SIZE,
          },
        ),
      ]);

      if (industriesRes.status === "fulfilled") {
        const industries = industriesRes.value;
        if (industries.length === 0) {
          setDisplayIndustry("hide");
        } else {
          setDisplayIndustry("show");
        }
        setIndustryList(
          industries.map((industry: Industry) => ({
            ...industry,
            isActive: Number(industry.id) === categoryIdNumber,
          })),
        );
        setActiveIndustry(categoryIdNumber);
      }

      if (
        productsRes.status === "fulfilled" &&
        productsRes.value?.statusCode === 200
      ) {
        const { products, totalPages } = productsRes.value;
        setProductList(products);
        setTotalPages(totalPages);
      }

      setIsIndustryLoading(false);
      setLoading(false);
    };

    loadInitialData();
  }, [categoryId]);

  // Fetch products on any filter change (debounced)
  useEffect(() => {
    if (isIndustryLoading) return;
    fetchPriceTrendProducts(page, pageSize, activeIndustry, searchTerm);
  }, [
    activeIndustry,
    searchTerm,
    page,
    pageSize,
    isIndustryLoading,
    fetchPriceTrendProducts,
  ]);

  // Scroll to product list only on page or industry change, not on search typing
  useEffect(() => {
    if (isIndustryLoading) return;
    handleScrollIntoView(productListRef, "start", "smooth", "start");
  }, [activeIndustry, page, pageSize ,isIndustryLoading]);

  return (
    <>
      <div>
        <PriceTrendCoverageBanner
          h1Text={h1Text || defaultH1Text}
          breadCrumb={breadCrumb || defaultBreadCrumb}
        />
        <Coverage />
        {!isIndustryLoading
          ? displayIndustry === "show" && (
              <BrowseIndustry
                style={INDUSTRY_BG}
                industryList={industryList}
                onIndustrySelect={handleIndustryFilter}
                description="Explore all industries we track and access price trends and market insights for thousands of products."
              />
            )
          : displayIndustry === "show" && (
              <div
                className="p-6 text-center flex justify-center"
                style={INDUSTRY_BG}
              >
                <CustomLoader />
              </div>
            )}
        <SearchSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div ref={productListRef}>
          <ProductList productList={productList} isLoading={loading} />
        </div>
        {totalPages !== 0 && (
          <div className="mb-[50px] stn-pad-x relative z-1 flex items-center justify-center gap-4 text-sm text-gray-700">
            <CustomPagination
              page={page}
              totalPages={totalPages}
              pageSize={pageSize}
              pageSizeOptions={[100, 200, 500]}
              onPageChange={(newPage) => {
                if (newPage === page) return;
                setLoading(true);
                setPage(newPage);
              }}
              onPageSizeChange={(newSize) => {
                if (newSize === pageSize) return;
                setLoading(true);
                setPageSize(newSize);
                setPage(1);
              }}
            />
          </div>
        )}
        <OurMethod className="mb-[50px]" />
      </div>
    </>
  );
}
