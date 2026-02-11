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
// import { IS_ENV_LOCAL } from "@/utils/helpers";
import { loadIndustries } from "@/utils/api.helpers";
import { MCR_Report_Type } from "@/types";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";
import { useStaticPageData } from "@/hooks/useStaticPageData";

//Constants
const DEFAULT_PAGE_SIZE = 12;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

// const REPORTS_BG: CSSProperties = {
//   background: "linear-gradient(34deg, #EDF2FF 20.02%, #D3DDF8 79.98%)",
// };

function MCRReports() {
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

      // Cancel the previous request if it's still running
      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      // Store the current controller reference
      controllerRef.current = controller;

      // if (industry) params.append("industry", industry);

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
        // console.error(error);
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
    // setPage(1); // Reset to page 1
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
    slug: "reports",
  };
  const defaultH1Text = "Reports";
  const defaultBreadCrumb = "Reports";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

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
                      setPage(1); // Reset page when pageSize changes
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

export default MCRReports;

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

{
  /* <Link
                      href="/industrial-products-list"
                      className="text-purple-1 hover:underline font-semibold text-base leading-5"
                      >
                      View All Products
                      </Link> */
}
