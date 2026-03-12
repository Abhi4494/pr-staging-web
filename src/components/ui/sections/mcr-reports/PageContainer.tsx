"use client";

import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import BrowseIndustry, {
  Industry,
} from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
import MCRReportsBanner from "@/components/ui/sections/mcr-reports/Banner";
import SearchSection from "@/components/ui/sections/mcr-reports/SearchSection";
import { CSSProperties, useEffect, useRef, useState } from "react";
import ProductDBBenefits from "@/components/ui/sections/industrial-products-covered/ProductDBBenefits";
import MCRReportsList from "@/components/ui/sections/mcr-reports/ReportsList";
import { useDebounce } from "@/hooks/useDebounce";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { loadIndustries } from "@/utils/api.helpers";
import { MCR_Report_Type } from "@/types";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";
import { StaticPageData } from "@/interfaces";

//Constants
const DEFAULT_PAGE_SIZE = 12;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

export default function PageContainer({ h1Text, breadCrumb }: StaticPageData) {
  const defaultH1Text = "Reports";

  const [searchTerm, setSearchTerm] = useState("");
  const [industryList, setIndustryList] = useState<Industry[]>([]);
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const [mcrReports, setMcrReports] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const controllerRef = useRef<AbortController | null>(null);

  const reportsListRef = useRef<HTMLDivElement>(null);

  const fetchProductList = useDebounce(
    async (
      currentPage: number,
      pageSize: number,
      industry: number | null,
      search?: string,
    ) => {
      setLoading(true);

      const params = new URLSearchParams({
        page: currentPage.toString(),
        pageSize: pageSize.toString(),
      });

      const controller = new AbortController();
      const signal = controller.signal;

      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      controllerRef.current = controller;

      try {
        const res = await fetch(`/api/mcr-report-list?${params.toString()}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            category_id: industry ?? "",
            search_text: search ?? "",
          }),
          signal,
        });

        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
        const { data, totalPages } = await res.json();

        const convertDataToMCRReportTypeData = data.map(
          (d: MCR_Report_Type) => {
            return {
              id: d.ReportId,
              image: d.Image,
              title: d.Title,
              discount: Number(d.discount_percent),
              url: d.Url,
              price: d.price,
              description: {
                headline: d.ShortTitle,
                summary: d.ShortDescription,
              },
            };
          },
        );

        setMcrReports(convertDataToMCRReportTypeData);
        setTotalPages(totalPages);
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "name" in error &&
          (error as { name?: string }).name !== "AbortError"
        ) {
          console.error("Failed to fetch products list:", error);
          setLoading(false);
        }
        setLoading(false);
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
    setIndustryList((prev) =>
      prev.map((industry) => ({
        ...industry,
        isActive: industry.id === id ? isActive : false,
      })),
    );

    setActiveIndustry(isActive ? id : null);

    handleScrollIntoView(reportsListRef, "start", "smooth", "start");
  };

  useEffect(() => {
    loadIndustries().then((res) => setIndustryList(res));
  }, []);

  useEffect(() => {
    fetchProductList(page, pageSize, activeIndustry, searchTerm);
  }, [page, pageSize, activeIndustry, searchTerm, fetchProductList]);

  return (
    <>
      <div className="">
        <MCRReportsBanner
          h1Text={h1Text || defaultH1Text}
          breadCrumb={breadCrumb}
        />
        <SearchSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isDataLoading={loading}
          searchResults={mcrReports}
          onSearchBtnClick={() =>
            handleScrollIntoView(reportsListRef, "start", "smooth", "start")
          }
        />
        <BrowseIndustry
          industryList={industryList}
          onIndustrySelect={handleIndustryFilter}
          style={INDUSTRY_BG}
          description={
            "Explore plant project reports across multiple sectors, each offering structured process insights, cost breakdowns, and full project economics."
          }
        />
        <div ref={reportsListRef}>
          {loading ? (
            <div
              id="loading-div"
              className="bg-gray-300 h-100 flex items-center justify-center"
            >
              <CustomLoader />
            </div>
          ) : (
            <div className="bg-gray-1 py-10">
              <MCRReportsList reportList={mcrReports} />
              {totalPages !== 0 && (
                <div className="mb-[50px] stn-pad-x relative z-1 mt-10 flex items-center justify-center gap-4 text-sm text-gray-700">
                  <CustomPagination
                    page={page}
                    totalPages={totalPages}
                    pageSize={pageSize}
                    pageSizeOptions={[12, 25, 50]}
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
            </div>
          )}
        </div>
        <OurClientsPcr />
        <ProductDBBenefits className="bg-gray-1 py-[50px]" />
        <MethodologySection
          description="Our Plant Project Report methodology combines process mapping, detailed cost analysis, and market research to evaluate project feasibility. It includes assessing raw material requirements, capital investments, and operating costs."
          buttonText="View More"
          bottomBgcolor="bg-gray-4"
          path="/methodology/manufacturing-plant-project-report"
        />
      </div>
    </>
  );
}
