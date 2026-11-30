"use client";

import React, { useEffect, useState, CSSProperties } from "react";
import Btn from "@/components/ui/common/Btn";

import Banner from "@/components/ui/sections/industrial-products-covered/Bannner";
// Legacy filter (kept for `Industry` type + commented JSX revert path).
import BrowseIndustry, {
  Industry,
} from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
// New combined search + industry-filter component (figma 2026-05-04).
import BrowseByCategoryV2 from "@/components/ui/sections/industrial-products-covered/BrowseByCategoryV2";
import Coverage from "@/components/ui/sections/industrial-products-covered/Coverage";
import ProductDBBenefits from "@/components/ui/sections/industrial-products-covered/ProductDBBenefits";
import ProductList from "@/components/ui/sections/industrial-products-covered/ProductList";
import { SearchTermContext } from "@/contexts";
// Legacy purple-band SearchSection — JSX usage commented below; import kept
// so reverting is a one-line uncomment.
import SearchSection from "@/components/ui/sections/industrial-products-covered/SearchSection";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { useDebounce } from "@/hooks/useDebounce";
import { loadIndustries } from "@/utils/api.helpers";
import { PCR_API_PRODUCT_TYPE } from "@/types";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import { handleScrollIntoView } from "@/utils/helpers";
import { StaticPageData } from "@/interfaces";

// Constants
const DEFAULT_PAGE_SIZE = 12;
// Min-chars threshold for the autocomplete dropdown + API call gate. Mirrors
// the value passed to BrowseByCategoryV2 so helper text and fetch behaviour
// stay in sync.
const SEARCH_MIN_CHARS = 3;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

const PRODUCT_BG: CSSProperties = {
  background: "linear-gradient(34deg, #EDF2FF 20.02%, #D3DDF8 79.98%)",
};

// Intentional no-op references: keep legacy imports/constants addressable so
// the commented-out JSX below can be re-enabled with a one-line revert. This
// silences TS "unused" hints without losing the revert breadcrumb.
void BrowseIndustry;
void SearchSection;
void INDUSTRY_BG;

export default function PageContainer({ h1Text, breadCrumb }: StaticPageData) {
  const defaultH1Text = "Industrial Products Covered";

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
        page: currentPage.toString(),
        pageSize: pageSize.toString(),
      });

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
      });
  }, []);

  useEffect(() => {
    // 3-char threshold gate: skip the API call while the user has typed
    // 1 or 2 characters. Empty string still goes through (no filter); industry
    // and pagination changes also go through regardless of search length.
    if (searchTerm.length > 0 && searchTerm.trim().length < SEARCH_MIN_CHARS) {
      return;
    }
    fetchProductList(page, pageSize, activeIndustry, searchTerm);
  }, [page, pageSize, activeIndustry, searchTerm, fetchProductList]);

  return (
    <div className="bg-gray-1 space-y-[50px]">
      <SearchTermContext.Provider value={{ searchTerm, setSearchTerm }}>
        <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb} />
        <div className="py-3 mb-0">
          <Coverage />
        </div>

        <div className="mb-0">
          {/* OLD: BrowseIndustry filter grid w/ INDUSTRY_BG gradient. Replaced
              by the new combined `BrowseByCategoryV2` below. Kept commented
              out for easy revert — do NOT delete. */}
          {/* {!isIndustryLoading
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
              )} */}
          {/* OLD: dedicated purple-band SearchSection (search + "View All
              Products" CTA). Superseded by the search row inside
              BrowseByCategoryV2. Kept commented for revert. */}
          {/* <SearchSection isLoading={setLoading} /> */}

          {/* NEW: combined search + industry filter (figma 2026-05-04). */}
          {displayIndustry === "show" ? (
            <BrowseByCategoryV2
              className="py-6"
              industryList={industryList}
              onIndustrySelect={handleIndustryFilter}
              isIndustryLoading={isIndustryLoading}
              searchTerm={searchTerm}
              searchPlaceholder="Search for production cost reports (e.g. Polyethylene, Methanol, Caustic Soda…)"
              onSearchChange={(value) => {
                setLoading(true);
                setSearchTerm(value);
              }}
              onSearchSubmit={() =>
                handleScrollIntoView(productListRef, "start", "smooth", "start")
              }
              // Inline autocomplete dropdown — feeds the same `products` array
              // the grid below renders. No `maxResultsShown` cap → full list,
              // scrollable inside the dropdown's max-h container.
              // Link template mirrors `ProductList.tsx` below, which renders
              // each product as `/production-cost-report-store/${product.url}`.
              searchResults={(
                products as Array<{
                  id: number;
                  title: string;
                  url: string;
                  industryName: string;
                }>
              ).map((p) => ({
                id: p.id,
                name: p.title,
                link: `/production-cost-report-store/${p.url}`,
                description: p.industryName,
              }))}
              isSearchResultsLoading={loading}
              searchMinChars={SEARCH_MIN_CHARS}
              description="Explore Production Cost Reports across major sectors, each offering clear insights into manufacturing routes and cost components."
              onAllProductsSelect={() => {
                const active = industryList.find((i) => i.isActive);
                if (active) handleIndustryFilter(active.id, active.name, false);
              }}
            />
          ) : null}

          <div ref={productListRef} className="pb-[50px]">
            {loading ? (
              <div className="bg-gray-300 h-100 flex items-center justify-center">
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
                <Btn
                  href="/industrial-products-list"
                  pressScale={0.98}
                  className="text-purple-1 hover:underline font-semibold text-base leading-5"
                >
                  View All Products
                </Btn>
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
