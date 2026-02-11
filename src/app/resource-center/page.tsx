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
// import { IS_ENV_LOCAL } from "@/utils/helpers";
import { Price_Trend_Product_TYPE } from "@/types";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { useDebounce } from "@/hooks/useDebounce";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";
import { useSearchParams } from "next/navigation";
import { useStaticPageData } from "@/hooks/useStaticPageData";

type Product = Price_Trend_Product_TYPE;

// ========================================
// OPTIMIZATION 1: Extract Constants
// ========================================

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

const DEFAULT_PAGE_SIZE = 100;

function PriceTrendCoverage() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("cat");

  const [searchTerm, setSearchTerm] = useState("");
  const [industryList, setIndustryList] = useState<Industry[]>([]);
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const [productList, setProductList] = useState<Product[]>([]);
  // const [displayProductList, setDisplayProductList] = useState<Product[]>([]);
  const [displayIndustry, setDisplayIndustry] = useState("show");
  const [isIndustryLoading, setIsIndustryLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const controllerRef = useRef<AbortController | null>(null);

  const [loading, setLoading] = useState(true);

  const productListRef = useRef<HTMLDivElement>(null);

  // ========================================
  // OPTIMIZATION 4: Memoized Callbacks
  // Prevent unnecessary re-renders
  // ========================================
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
      setPage(1); // Reset to page 1 when changing industry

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
        // product_type: "price-trend",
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

      // Cancel the previous request if it's still running
      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      // Store the current controller reference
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

  // ========================================
  // OPTIMIZATION 2: Parallel Initial Data Fetching
  // Fetch industries and initial products simultaneously
  // ========================================
  useEffect(() => {
    const loadInitialData = async () => {
      setIsIndustryLoading(true);
      setLoading(true);

      const categoryIdNumber = categoryId ? Number(categoryId) : null;

      // Fetch industries and initial products in parallel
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

      // Process industries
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

      // Process products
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

  // ========================================
  // OPTIMIZATION 3: Memoized Fetch Function
  // Only fetch products when filters change (not on initial load)
  // ========================================
  useEffect(() => {
    if (isIndustryLoading) return; // Skip if still loading initial data
    handleScrollIntoView(productListRef, "start", "smooth", "start");
    fetchPriceTrendProducts(page, pageSize, activeIndustry, searchTerm);
  }, [
    activeIndustry,
    searchTerm,
    page,
    pageSize,
    isIndustryLoading,
    fetchPriceTrendProducts,
  ]);

  const apiBody = {
    slug: "resource-center",
  };
  const defaultH1Text = "Price Trend Coverage";
  const defaultBreadCrumb = "Resource Center";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <>
      <div>
        <PriceTrendCoverageBanner
          h1Text={h1Text || defaultH1Text}
          breadCrumb={breadCrumb}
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
                setPage(1); // Reset page when pageSize changes
              }}
            />
          </div>
        )}
        <OurMethod className="mb-[50px]" />
      </div>
    </>
  );
}

export default PriceTrendCoverage;

// const PRODUCTS1 = [
//   {
//     id: "1",
//     name: "Acetonitrile",
//     link: "/product/acetonitrile",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "2",
//     name: "Acetonitrile_1",
//     link: "/product/acetonitrile",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "3",
//     name: "Acetonitrile_2",
//     link: "/product/acetonitrile",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "4",
//     name: "Acetonitrile_3",
//     link: "/product/acetonitrile",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "5",
//     name: "Benzene",
//     link: "/product/benzene",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "6",
//     name: "Benzene_1",
//     link: "/product/benzene",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "7",
//     name: "Benzene_2",
//     link: "/product/benzene",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "8",
//     name: "Benzene_3",
//     link: "/product/benzene",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "9",
//     name: "Chloroform",
//     link: "/product/chloroform",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "10",
//     name: "Chloroform_1",
//     link: "/product/chloroform",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "11",
//     name: "Chloroform_2",
//     link: "/product/chloroform",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "12",
//     name: "Chloroform_3",
//     link: "/product/chloroform",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "13",
//     name: "Dichloromethane",
//     link: "/product/dichloromethane",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "14",
//     name: "Dichloromethane_1",
//     link: "/product/dichloromethane",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "15",
//     name: "Dichloromethane_2",
//     link: "/product/dichloromethane",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "16",
//     name: "Dichloromethane_3",
//     link: "/product/dichloromethane",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "17",
//     name: "Ethanol",
//     link: "/product/ethanol",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "18",
//     name: "Ethanol_1",
//     link: "/product/ethanol",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "19",
//     name: "Ethanol_2",
//     link: "/product/ethanol",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "20",
//     name: "Ethanol_3",
//     link: "/product/ethanol",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "21",
//     name: "Hexane",
//     link: "/product/hexane",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "22",
//     name: "Hexane_1",
//     link: "/product/hexane",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "23",
//     name: "Hexane_2",
//     link: "/product/hexane",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "24",
//     name: "Hexane_3",
//     link: "/product/hexane",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "25",
//     name: "Isopropanol",
//     link: "/product/isopropanol",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "26",
//     name: "Isopropanol_1",
//     link: "/product/isopropanol",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "27",
//     name: "Isopropanol_2",
//     link: "/product/isopropanol",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "28",
//     name: "Isopropanol_3",
//     link: "/product/isopropanol",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "29",
//     name: "Methanol",
//     link: "/product/methanol",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "30",
//     name: "Methanol_1",
//     link: "/product/methanol",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "31",
//     name: "Methanol_2",
//     link: "/product/methanol",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "32",
//     name: "Methanol_3",
//     link: "/product/methanol",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "33",
//     name: "Toluene",
//     link: "/product/toluene",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "34",
//     name: "Toluene_1",
//     link: "/product/toluene",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "35",
//     name: "Toluene_2",
//     link: "/product/toluene",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "36",
//     name: "Toluene_3",
//     link: "/product/toluene",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "37",
//     name: "Water",
//     link: "/product/water",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "38",
//     name: "Water_1",
//     link: "/product/water",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "39",
//     name: "Water_2",
//     link: "/product/water",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "40",
//     name: "Water_3",
//     link: "/product/water",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "41",
//     name: "Acetone",
//     link: "/product/acetone",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "42",
//     name: "Acetone_1",
//     link: "/product/acetone",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "43",
//     name: "Acetone_2",
//     link: "/product/acetone",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "44",
//     name: "Acetone_3",
//     link: "/product/acetone",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "45",
//     name: "Propylene Glycol",
//     link: "/product/propylene-glycol",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "46",
//     name: "Propylene Glycol_1",
//     link: "/product/propylene-glycol",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "47",
//     name: "Propylene Glycol_2",
//     link: "/product/propylene-glycol",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "48",
//     name: "Propylene Glycol_3",
//     link: "/product/propylene-glycol",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "49",
//     name: "Cyclohexane",
//     link: "/product/cyclohexane",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "50",
//     name: "Cyclohexane_1",
//     link: "/product/cyclohexane",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "51",
//     name: "Cyclohexane_2",
//     link: "/product/cyclohexane",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "52",
//     name: "Cyclohexane_3",
//     link: "/product/cyclohexane",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "53",
//     name: "Glycerol",
//     link: "/product/glycerol",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "54",
//     name: "Glycerol_1",
//     link: "/product/glycerol",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "55",
//     name: "Glycerol_2",
//     link: "/product/glycerol",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "56",
//     name: "Glycerol_3",
//     link: "/product/glycerol",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "57",
//     name: "Dimethyl Sulfoxide",
//     link: "/product/dimethyl-sulfoxide",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "58",
//     name: "Dimethyl Sulfoxide_1",
//     link: "/product/dimethyl-sulfoxide",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "59",
//     name: "Dimethyl Sulfoxide_2",
//     link: "/product/dimethyl-sulfoxide",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "60",
//     name: "Dimethyl Sulfoxide_3",
//     link: "/product/dimethyl-sulfoxide",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "61",
//     name: "Ethyl Acetate",
//     link: "/product/ethyl-acetate",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "62",
//     name: "Ethyl Acetate_1",
//     link: "/product/ethyl-acetate",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "63",
//     name: "Ethyl Acetate_2",
//     link: "/product/ethyl-acetate",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "64",
//     name: "Ethyl Acetate_3",
//     link: "/product/ethyl-acetate",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "65",
//     name: "Butanol",
//     link: "/product/butanol",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "66",
//     name: "Butanol_1",
//     link: "/product/butanol",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "67",
//     name: "Butanol_2",
//     link: "/product/butanol",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "68",
//     name: "Butanol_3",
//     link: "/product/butanol",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "69",
//     name: "Acetic Acid",
//     link: "/product/acetic-acid",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "70",
//     name: "Acetic Acid_1",
//     link: "/product/acetic-acid",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "71",
//     name: "Acetic Acid_2",
//     link: "/product/acetic-acid",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "72",
//     name: "Acetic Acid_3",
//     link: "/product/acetic-acid",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "73",
//     name: "Formic Acid",
//     link: "/product/formic-acid",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "74",
//     name: "Formic Acid_1",
//     link: "/product/formic-acid",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "75",
//     name: "Formic Acid_2",
//     link: "/product/formic-acid",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "76",
//     name: "Formic Acid_3",
//     link: "/product/formic-acid",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "77",
//     name: "Sodium Chloride",
//     link: "/product/sodium-chloride",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "78",
//     name: "Sodium Chloride_1",
//     link: "/product/sodium-chloride",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "79",
//     name: "Sodium Chloride_2",
//     link: "/product/sodium-chloride",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
//   {
//     id: "80",
//     name: "Sodium Chloride_3",
//     link: "/product/sodium-chloride",
//     industry: "Machinery, Electronics and Durables",
//     category: "",
//   },
//   {
//     id: "81",
//     name: "Glycol",
//     link: "/product/glycol",
//     industry: "Agriculture",
//     category: "",
//   },
//   {
//     id: "82",
//     name: "Glycol_1",
//     link: "/product/glycol",
//     industry: "Chemicals",
//     category: "",
//   },
//   {
//     id: "83",
//     name: "Glycol_2",
//     link: "/product/glycol",
//     industry: "Food and Beverages",
//     category: "",
//   },
//   {
//     id: "84",
//     name: "Glycol_3",
//     link: "/product/glycol",
//     industry: "Healthcare",
//     category: "",
//   },
//   {
//     id: "85",
//     name: "Boric Acid",
//     link: "/product/boric-acid",
//     industry: "Flavours and Fragrances",
//     category: "",
//   },
//   {
//     id: "86",
//     name: "Boric Acid_1",
//     link: "/product/boric-acid",
//     industry: "Packaging",
//     category: "",
//   },
//   {
//     id: "87",
//     name: "Boric Acid_2",
//     link: "/product/boric-acid",
//     industry: "Energy, Metals and Minerals",
//     category: "",
//   },
//   {
//     id: "88",
//     name: "Boric Acid_3",
//     link: "/product/boric-acid",
//     industry: "Operating Costs, Logistics and Utilities",
//     category: "",
//   },
// ];

// const INDUSTRIES = [
//   {
//     id: 1,
//     name: "Agriculture",
//     productCount: "120+ products",
//     icon: "/industrial-products-covered/Agriculture.webp",
//     alt: "",
//     isActive: true,
//   },
//   {
//     id: 2,
//     name: "Chemicals",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/chemicals.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 3,
//     name: "Food and Beverages",
//     productCount: "120+ products",
//     icon: "/industrial-products-covered/food-and-beverages.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 4,
//     name: "Healthcare",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/Healthcare.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 5,
//     name: "Flavours and Fragrances",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/flavours-and-fragrances.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 6,
//     name: "Packaging",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/packaging.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 7,
//     name: "Energy, Metals and Minerals",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/energy-metals-and-minerals.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 8,
//     name: "Operating Costs, Logistics and Utilities",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/operating-costs-logistics-and-utilities.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 9,
//     name: "Machinery, Electronics and Durables",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/forklift-truck-3d-model-in-blue-and-purple-theme.webp",
//     alt: "",
//     isActive: false,
//   },
// ];

// const PRODUCTS = PRODUCTS1.map((p) => ({
//   id: Number(p.id),
//   name: p.name,
//   link: p.link,
//   industryId: INDUSTRIES.find((i) => i.name === p.industry)?.id,
// }));
