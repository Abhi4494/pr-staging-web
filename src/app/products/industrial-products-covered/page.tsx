"use client";

import React, { useEffect, useState, CSSProperties } from "react";
import Link from "next/link";

import Banner from "@/components/ui/sections/industrial-products-covered/Bannner";
import BrowseIndustry, {
  Industry,
} from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
import Coverage from "@/components/ui/sections/industrial-products-covered/Coverage";
// import MethodologySection from "@/components/ui/sections/industrial-products-covered/MethodologySection";
import ProductDBBenefits from "@/components/ui/sections/industrial-products-covered/ProductDBBenefits";
import ProductList from "@/components/ui/sections/industrial-products-covered/ProductList";
import { SearchTermContext } from "@/contexts";
import SearchSection from "@/components/ui/sections/industrial-products-covered/SearchSection";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { useDebounce } from "@/hooks/useDebounce";
// import { IS_ENV_LOCAL } from "@/utils/helpers";
import { loadIndustries } from "@/utils/api.helpers";
import { PCR_API_PRODUCT_TYPE } from "@/types";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import { handleScrollIntoView } from "@/utils/helpers";
import { useStaticPageData } from "@/hooks/useStaticPageData";
// import { fetchProducts } from "@/lib/pcr/api";

// Constants
const DEFAULT_PAGE_SIZE = 12;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

const PRODUCT_BG: CSSProperties = {
  background: "linear-gradient(34deg, #EDF2FF 20.02%, #D3DDF8 79.98%)",
};

export default function IndustrialProductsCovered() {
  const [searchTerm, setSearchTerm] = useState("");
  const [industryList, setIndustryList] = useState<Industry[]>([]);
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const [products, setProducts] = useState([]);
  const [displayIndustry, setDisplayIndustry] = useState("show");
  const [isIndustryLoading, setIsIndustryLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const productListRef = React.useRef<HTMLDivElement>(null);

  const fetchProductList = useDebounce(
    async (
      currentPage: number,
      pageSize: number,
      industry?: number | null,
      search?: string,
    ) => {
      setLoading(true);

      const params = new URLSearchParams({
        // product_type: "PCR",
        page: currentPage.toString(),
        pageSize: pageSize.toString(),
      });

      // if (industry) params.append("industry", industry.toString());
      // if (search) params.append("search", search);

      try {
        const res = await fetch(
          `/api/industrial-products-list?${params.toString()}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              product_type: "PCR",
              category_id: industry ?? "",
              search_text: search,
            }),
          },
        );

        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
        const { data, totalPages } = await res.json();

        const convertDataToProductTypeData = data
          .sort(
            (a: PCR_API_PRODUCT_TYPE, b: PCR_API_PRODUCT_TYPE) =>
              a.pcr_report_list.length - b.pcr_report_list.length,
          )
          .map((d: PCR_API_PRODUCT_TYPE) => ({
            id: d.ProductID,
            title: d.Name,
            industryId: d.CategoryID,
            industryName:
              industryList.find((i) => i.id === d.CategoryID)?.name || "",
            description: d.PCReportDescription,
            url: d.Url,
            reports: d.pcr_report_list,
          }));
        setProducts(convertDataToProductTypeData);
        setTotalPages(totalPages);
      } catch (error) {
        console.error(error);
        setTotalPages(0);
      } finally {
        setLoading(false);
      }
    },
    300,
  );

  const handleIndustryFilter = async (
    id: number,
    name: string,
    isActive: boolean,
  ) => {
    setLoading(true);
    setPage(1); // Reset to page 1
    setIndustryList((prev) =>
      prev.map((industry) => ({
        ...industry,
        isActive: industry.id === id ? isActive : false,
      })),
    );

    setActiveIndustry(isActive ? id : null);
    handleScrollIntoView(productListRef, "start", "smooth", "start");
  };

  useEffect(() => {
    setIsIndustryLoading(true);
    loadIndustries()
      .then((res) => {
        if (res.length === 0) {
          setDisplayIndustry("hide");
        } else {
          setDisplayIndustry("show");
        }
        setIsIndustryLoading(false);
        setIndustryList(res);
        setActiveIndustry(
          res.find((r: { isActive: boolean }) => r.isActive)?.id || null,
        );
      })
      .catch((err) => {
        console.log(err);
        setIndustryList([]);
        // setActiveIndustry(INDUSTRIES.find((i) => i.isActive)?.id || null);
      });
    // if (IS_ENV_LOCAL) {
    // } else {
    //   setIndustryList(INDUSTRIES);
    //   setActiveIndustry(INDUSTRIES.find((i) => i.isActive)?.id || null);
    // }
  }, []);

  useEffect(() => {
    fetchProductList(page, pageSize, activeIndustry, searchTerm);
  }, [page, pageSize, activeIndustry, searchTerm, fetchProductList]);

  const apiBody = {
    slug: "products/industrial-products-covered",
  };
  const defaultH1Text = "Industrial Products Covered";
  const defaultBreadCrumb = "Industrial Products Covered";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );
  return (
    <div className="bg-gray-1 space-y-[50px]">
      <SearchTermContext.Provider value={{ searchTerm, setSearchTerm }}>
        <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb} />
        <Coverage />

        <div className="mb-0">
          {!isIndustryLoading
            ? displayIndustry === "show" && (
                <BrowseIndustry
                  style={INDUSTRY_BG}
                  industryList={industryList}
                  onIndustrySelect={handleIndustryFilter}
                  description={
                    "Explore Production Cost Reports across major sectors, each offering clear insights into manufacturing routes and cost components."
                  }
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
          <SearchSection isLoading={setLoading} />

          <div ref={productListRef} className="pb-[50px]">
            {loading ? (
              <div className="bg-gray-300 h-100 flex items-center justify-center">
                {/* Loading... */}
                <CustomLoader />
              </div>
            ) : (
              <>
                <ProductList products={products} style={PRODUCT_BG} />
                {totalPages === 0 && <div className="mb-[40px]"></div>}
              </>
            )}

            {totalPages !== 0 && (
              <div className="mb-[50px] stn-pad-x relative z-1 mt-10 flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-gray-700">
                <CustomPagination
                  page={page}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  pageSizeOptions={[12, 24, 50]}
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
                <Link
                  href="/industrial-products-list"
                  className="text-purple-1 hover:underline font-semibold text-base leading-5"
                >
                  View All Products
                </Link>
              </div>
            )}

            <ProductDBBenefits />
          </div>
        </div>

        <MethodologySection
          imageUrl="/industrial-products-covered/methodology.webp"
          path={"/methodology/production-cost-report"}
          buttonText="View More"
          description="We deliver clear, reliable production cost assessments by combining validated primary data with comprehensive market analysis. Our transparent models provide a verified breakdown of all major cost components, from raw materials to labour. This data-driven approach is benchmarked to support your most informed investment and operational decisions."
        />
      </SearchTermContext.Provider>
    </div>
  );
}

// const INDUSTRIES = [

{
  /* <BrowseIndustry
  industryList={industryList}
  onIndustrySelect={handleIndustryFilter}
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
  style={INDUSTRY_BG}
/> */
}
