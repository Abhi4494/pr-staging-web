import React from "react";
import { useSearch } from "../../common/new_context_providers/SearchContext";
import PCRReportList, { CostAnalysisReportListType } from "./PCRReportList";
import ReportSearch from "./ReportSearch";
import { fetchPostReportList } from "@/lib/pcr/api";
import { API_PCR_Reports_List_TYPE } from "@/types";
import CustomPagination from "../../common/CustomPagination";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import CustomLoader from "../../common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";

type Props = {
  slug?: string;
};

const DEFAULT_PAGE_SIZE = 10;

function CostAnalysisContainer({ slug = "" }: Props) {
  // seededSearchFromUrl — true only when the wrapping SearchProvider opted
  // into the ?search= URL seed AND a valid param was applied on landing
  // (websearch "View All" flow, 2026-08-13). /search/[slug] reuses this
  // container through a NON-opted-in provider, so it always gets false there.
  const { searchTerm, handleStringSearchChange, seededSearchFromUrl } =
    useSearch();
  const [isLoading, setIsLoading] = React.useState(true);
  const [message, setMessage] = React.useState("");
  const [pcrReportList, setPCRReportList] = React.useState<
    CostAnalysisReportListType[]
  >([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = React.useState(0);

  const [noResultSearchTerm, setNoResultSearchTerm] = React.useState("");

  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const controllerRef = React.useRef<AbortController | null>(null); // Ref to store the controller

  // Scroll target for the seeded-landing auto-scroll: wraps the results
  // region (loader / list / no-results) below.
  const reportListRef = React.useRef<HTMLDivElement | null>(null);
  // One-shot guard — scroll exactly once (first seeded results render),
  // never again on later isLoading flips from typing / pagination.
  const seededScrollDoneRef = React.useRef(false);

  // Seeded-landing auto-scroll (2026-08-13 follow-up): when the page landed
  // via a websearch "View All" click, scroll the filtered report list into
  // view ONCE after the seeded fetch resolves (isLoading false → real list,
  // not the loader). Plain landings never scroll.
  React.useEffect(() => {
    if (!seededSearchFromUrl || isLoading || seededScrollDoneRef.current)
      return;
    seededScrollDoneRef.current = true;
    handleScrollIntoView(reportListRef, "start", "smooth", "start");
  }, [seededSearchFromUrl, isLoading]);

  // Defining an async function to fetch and process data
  async function loadReportList(
    query: string,
    currentPage: number,
    limit: number
  ) {
    const controller = new AbortController(); // Create a new AbortController for the current request

    // Abort any ongoing request before starting a new one
    if (controllerRef.current) {
      controllerRef.current.abort(); // Cancel the previous request
    }

    controllerRef.current = controller; // Store the controller reference

    setPage(currentPage);
    const body = {
      search_text: query,
      category_id: "",
    };

    const params = {
      page: currentPage,
      limit: limit,
    };

    try {
      // Wait for the fetchPostReportList function to resolve
      const { data, totalPages: tp } = (await fetchPostReportList(
        body,
        params,
        controller.signal
      )) as Record<string, string | number | unknown[]>;

      if ((data as unknown[]).length === 0) {
        setNoResultSearchTerm(searchTerm);
      } else {
        setNoResultSearchTerm("");
      }

      // Map and modify the fetched data
      const modifiedReportListData = (data as API_PCR_Reports_List_TYPE[]).map(
        (d: API_PCR_Reports_List_TYPE) => {
          // const formattedDate = new Date("16-09-2023").toLocaleDateString(
          //   "en-US",
          //   {
          //     year: "numeric",
          //     month: "short",
          //     day: "numeric",
          //   }
          // );
          return {
            id: d.PCReportID,
            name: d.ShortName,
            description: d.ShortDescription,
            url: d.Url,
            tags: [
              {
                name: d.category_data.CategoryName,
                url: d.category_data.Url,
              },
            ],
            country: { name: d.country_data.CountryName },
            quater: d.Quater,
            price: d.price,
            strikePrice: d.StrikePrice,
            discount: d.discount_percent,
            // date: formattedDate,
          };
        }
      );

      // Update the state with the modified data
      setTotalPages(tp as number);
      setPCRReportList(modifiedReportListData);
      setIsLoading(false);
    } catch (error) {
      // A newer search aborted this request on purpose (axios reports it as
      // CanceledError / ERR_CANCELED, fetch as AbortError) - not a real failure.
      if (
        controller.signal.aborted ||
        (typeof error === "object" &&
          error !== null &&
          (["AbortError", "CanceledError"].includes(
            (error as { name?: string }).name ?? ""
          ) ||
            (error as { code?: string }).code === "ERR_CANCELED"))
      ) {
        return;
      }
      setMessage("Error Loading Reports!!! Please Try Again");
      setIsLoading(false);
      setTotalPages(0);
      console.error("Failed to fetch report list:", error);
    }
  }

  React.useEffect(() => {
    if (!handleStringSearchChange) return;
    handleStringSearchChange(slug);
  }, []);

  //search effect
  React.useEffect(() => {
    // Cleanup the previous timeout if it's still running
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (noResultSearchTerm !== "" && searchTerm.startsWith(noResultSearchTerm))
      return;
    // Set loading state before making the API call
    setIsLoading(true);
    setTotalPages(0);
    // Call the async function
    timeoutRef.current = setTimeout(() => {
      loadReportList(searchTerm, 1, pageSize);
    }, 0);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (controllerRef.current) controllerRef.current.abort(); // Abort the ongoing request if any
    };
  }, [searchTerm]);

  //page or limit change effect
  React.useEffect(() => {
    // Call the async function
    // Set loading state before making the API call
    setIsLoading(true);
    loadReportList(searchTerm, page, pageSize);
  }, [page, pageSize]);

  return (
    <>
      <ReportSearch />
      {/* Wrapper div = scroll anchor for the seeded-landing auto-scroll
          effect above. Plain div, no styling — layout unchanged. */}
      <div ref={reportListRef}>
        {isLoading ? (
          <div className="stn-pad-x py-6 text-center flex items-center justify-center m-[100px_0_100px]">
            <CustomLoader />
          </div>
        ) : pcrReportList && pcrReportList.length > 0 ? (
          <>
            <PCRReportList reportsList={pcrReportList} />
          </>
        ) : message === "" ? (
          <div className="m-[100px_0_100px] flex justify-center">
            <NoSearchResults />
          </div>
        ) : (
          <div className="stn-pad-x m-[100px_0_100px] py-6 text-center text-red-500">
            {message}
          </div>
        )}
      </div>
      {totalPages !== 0 && (
        <div className="flex justify-center mt-5 mb-[50px]">
          <CustomPagination
            page={page ?? 1}
            pageSize={pageSize ?? DEFAULT_PAGE_SIZE}
            totalPages={totalPages ?? 1}
            onPageChange={(newPage) => {
              setIsLoading(true);
              setPage(newPage);
            }}
            onPageSizeChange={(newSize) => {
              setIsLoading(true);
              setPageSize(newSize);
              setPage(1);
            }}
          />
        </div>
      )}
    </>
  );
}

export default CostAnalysisContainer;
