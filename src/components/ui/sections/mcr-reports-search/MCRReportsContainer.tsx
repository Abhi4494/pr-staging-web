import React from "react";
import { useSearch } from "../../common/new_context_providers/SearchContext";
import MCRReportList, { MCRReportListType } from "./MCRReportList";
import ReportSearch from "./MCRReportSearch";
// import { fetchPostReportList } from "@/lib/pcr/api";
import { API_MCR_Reports_List_TYPE } from "@/types";
import CustomPagination from "../../common/CustomPagination";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import { fetchMCRReportsList } from "@/lib/mcr/api";

type Props = {
  slug: string;
};

const DEFAULT_PAGE_SIZE = 10;

function MCRReportsContainer({ slug }: Props) {
  const { searchTerm, handleStringSearchChange } = useSearch();
  const [isLoading, setIsLoading] = React.useState(true);
  const [message, setMessage] = React.useState("");
  const [pcrReportList, setPCRReportList] = React.useState<MCRReportListType[]>(
    []
  );
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = React.useState(1);

  const [noResultSearchTerm, setNoResultSearchTerm] = React.useState("");

  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  // const controllerRef = React.useRef<AbortController | null>(null);

  // Defining an async function to fetch and process data
  async function loadReportList(
    query: string,
    currentPage: number,
    limit: number
  ) {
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
      const { data, totalPages: tp } = (await fetchMCRReportsList(
        body,
        params
      )) as Record<string, string | number | unknown[]>;

      if (data && (data as unknown[]).length === 0) {
        setNoResultSearchTerm(searchTerm);
      } else {
        setNoResultSearchTerm("");
      }

      // Map and modify the fetched data
      const modifiedReportListData = (data as API_MCR_Reports_List_TYPE[]).map(
        (d: API_MCR_Reports_List_TYPE) => {
          const formattedDate = new Date("16-09-2023").toLocaleDateString(
            "en-US",
            {
              year: "numeric",
              month: "short",
              day: "numeric",
            }
          );
          return {
            id: d.ReportId,
            name: d.Title,
            shortName: d.ShortTitle,
            description: d.ShortDescription,
            url: d.Url,
            tags: ["agriculture", "chemical"],
            date: formattedDate,
          };
        }
      );

      // Update the state with the modified data
      setTotalPages(tp as number);
      setPCRReportList(modifiedReportListData);
      setIsLoading(false);
    } catch (error) {
      setMessage("Error Loading Reports!!! Please Try Again After Some Time");
      setIsLoading(false);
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
    // Call the async function
    timeoutRef.current = setTimeout(() => {
      loadReportList(searchTerm, 1, pageSize);
    }, 300);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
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
      {isLoading ? (
        <div className="stn-pad-x py-6 text-center m-[100px_0_100px] ">
          Loading Reports...
        </div>
      ) : pcrReportList && pcrReportList.length > 0 ? (
        <>
          <MCRReportList reportsList={pcrReportList} />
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
        </>
      ) : message === "" ? (
        <div className="m-[100px_0_100px] flex justify-center">
          <NoSearchResults />
        </div>
      ) : (
        <div className="stn-pad-x m-[100px_0_100px]  py-6 text-center text-red-500">
          {message}
        </div>
      )}
    </>
  );
}

export default MCRReportsContainer;
