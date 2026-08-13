"use client";

import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
// `BrowseIndustry` retained for the `Industry` type only; the visual
// component is now superseded by the new combined `BrowseByCategoryV2` below.
// Import kept (not deleted) so legacy callers and types stay intact.
import BrowseIndustry, {
  Industry,
} from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
// New combined search + industry-filter component (2026-05-04 figma).
import BrowseByCategoryV2 from "@/components/ui/sections/industrial-products-covered/BrowseByCategoryV2";
import MCRReportsBanner from "@/components/ui/sections/mcr-reports/Banner";
// Legacy SearchSection (autocomplete dropdown) — JSX usage commented out
// below in favour of the search row inside `BrowseByCategoryV2`. Import kept
// so future revert is a one-line uncomment.
import SearchSection from "@/components/ui/sections/mcr-reports/SearchSection";
import { CSSProperties, useEffect, useRef, useState } from "react";
import ProductDBBenefits from "@/components/ui/sections/industrial-products-covered/ProductDBBenefits";
import MCRReportsList from "@/components/ui/sections/mcr-reports/ReportsList";
import { useDebounce } from "@/hooks/useDebounce";
import { useSearchQuerySeed } from "@/hooks/useSearchQuerySeed";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { loadIndustries } from "@/utils/api.helpers";
import { MCR_Report_Type } from "@/types";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";
import { StaticPageData } from "@/interfaces";

//Constants
const DEFAULT_PAGE_SIZE = 12;
// Min-chars threshold for the autocomplete dropdown + API call gate. Mirrors
// the value passed to BrowseByCategoryV2 so the helper text and the actual
// fetch behaviour stay in sync.
const SEARCH_MIN_CHARS = 3;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

// Intentional no-op references: keep legacy imports (BrowseIndustry,
// SearchSection, INDUSTRY_BG) addressable so the commented-out JSX below can
// be re-enabled with a one-line revert. `void` tells TS we know these are
// referenced on purpose without actually using them at runtime.
void BrowseIndustry;
void SearchSection;
void INDUSTRY_BG;

export default function PageContainer({ h1Text, breadCrumb }: StaticPageData) {
  const defaultH1Text = "Reports";

  const [searchTerm, setSearchTerm] = useState("");

  // Mount-only seed from the ?search= param appended by the websearch
  // "View All" button (2026-08-13): prefills the search box and makes the
  // very first debounced fetch below run with the seeded term (the initial
  // empty-term call is collapsed by the debounce timer, so only one request
  // fires). The hook ignores params under 3 chars, matching this page's own
  // SEARCH_MIN_CHARS fetch gate.
  const seededFromUrl = useSearchQuerySeed(setSearchTerm);
  // One-shot guard for the seeded-landing scroll below — ensures we scroll
  // exactly once (on the first seeded results render), never again on later
  // loading flips from the user's own typing / pagination.
  const seededScrollDoneRef = useRef(false);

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
    // "mrr" — MCR reports surface; pull mrrReportCount per category so the
    // industry tiles show the report count rather than the PCR product count.
    loadIndustries("mrr").then((res) => setIndustryList(res));
  }, []);

  // Seeded-landing auto-scroll (2026-08-13 follow-up): when the page landed
  // via a websearch "View All" click (?search= applied), scroll the filtered
  // results list into view ONCE, after the seeded fetch has resolved
  // (`loading` false → the list is actually rendered, not the loader).
  // Plain landings never scroll (`seededFromUrl` stays false). Same
  // handleScrollIntoView call the manual search-submit button already uses,
  // so the motion feels identical to existing behaviour.
  useEffect(() => {
    if (!seededFromUrl || loading || seededScrollDoneRef.current) return;
    seededScrollDoneRef.current = true;
    handleScrollIntoView(reportsListRef, "start", "smooth", "start");
  }, [seededFromUrl, loading]);

  useEffect(() => {
    // 3-char threshold gate: skip the API call while the user has typed
    // 1 or 2 characters. Empty string still goes through (means "no filter,
    // show everything"); industry / pagination changes also go through
    // regardless of search length so the page stays responsive.
    if (searchTerm.length > 0 && searchTerm.trim().length < SEARCH_MIN_CHARS) {
      return;
    }
    fetchProductList(page, pageSize, activeIndustry, searchTerm);
  }, [page, pageSize, activeIndustry, searchTerm, fetchProductList]);

  return (
    <>
      <div className="">
        <MCRReportsBanner
          h1Text={h1Text || defaultH1Text}
          breadCrumb={breadCrumb}
        />
        {/* OLD: dedicated SearchSection with autocomplete. Superseded by the
            search input baked into BrowseByCategoryV2 (figma 2026-05-04).
            Left commented for easy revert — do NOT delete. */}
        {/* <SearchSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isDataLoading={loading}
          searchResults={mcrReports}
          onSearchBtnClick={() =>
            handleScrollIntoView(reportsListRef, "start", "smooth", "start")
          }
        /> */}
        {/* OLD: BrowseIndustry filter grid. Superseded by BrowseByCategoryV2.
            Left commented for easy revert — do NOT delete. */}
        {/* <BrowseIndustry
          industryList={industryList}
          onIndustrySelect={handleIndustryFilter}
          style={INDUSTRY_BG}
          description={
            "Explore plant project reports across multiple sectors, each offering structured process insights, cost breakdowns, and full project economics."
          }
        /> */}
        {/* NEW: combined search + industry filter (figma 2026-05-04). */}
        <BrowseByCategoryV2
          className="py-6"
          industryList={industryList}
          onIndustrySelect={handleIndustryFilter}
          isIndustryLoading={industryList.length === 0 && loading}
          searchTerm={searchTerm}
          searchPlaceholder="Search by report title (e.g. Ethanol, Sugar, Cement…)"
          onSearchChange={(value) => {
            setLoading(true);
            setSearchTerm(value);
          }}
          onSearchSubmit={() =>
            handleScrollIntoView(reportsListRef, "start", "smooth", "start")
          }
          // Inline autocomplete dropdown — feeds the same `mcrReports` the
          // grid below renders, so users can either click a result to jump
          // straight to the report or press Search to scroll to the full grid.
          // No `maxResultsShown` cap — the dropdown's own max-h + overflow
          // keeps it visually bounded.
          // Link template mirrors `MCRReportsList.tsx` below, which renders
          // each report as `/reports/${report.url}`.
          searchResults={(
            mcrReports as Array<{
              id: number;
              title: string;
              url: string;
              description: { headline: string };
            }>
          ).map((r) => ({
            id: r.id,
            name: r.title,
            link: `/reports/${r.url}`,
            description: r.description?.headline,
          }))}
          isSearchResultsLoading={loading}
          searchMinChars={SEARCH_MIN_CHARS}
          description="Explore plant project reports across multiple sectors, each offering structured process insights, cost breakdowns, and full project economics."
          // BrowseByCategoryV2's defaults are written for product listings
          // ("No products matched…", "Can't find your product?"). MCR is a
          // reports listing, so override every "product"-flavoured string
          // to keep the surface's copy consistent end-to-end (review 2026-05-05).
          noResultsText="No reports matched your search."
          contactPrefix="Can't find your report?"
          // Trailing pill on this surface lists "reports", not "products" —
          // override the BrowseByCategoryV2 default so the copy matches the
          // listing's content type (figma + product copy review 2026-05-05).
          allProductsLabel="All Reports"
          onAllProductsSelect={() => {
            // Clear any active industry — same shape `handleIndustryFilter`
            // expects when the user toggles the active pill off.
            const active = industryList.find((i) => i.isActive);
            if (active) handleIndustryFilter(active.id, active.name, false);
          }}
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
