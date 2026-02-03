"use client";
import Banner from "./Banner";
import Packaging from "../report-center/Packaging";
import PCRCardsList from "./PCRCardsList";
import React from "react";
import CustomPagination from "../../common/CustomPagination";
import { fetchPCRReportsList } from "@/lib/pcr/api";
import { handleScrollIntoView } from "@/utils/helpers";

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
  // reportsData: API_PCR_Reports_List_TYPE[];
}

interface Props {
  slug?: string;
  response: IndustryWiseFilterReportsResponse;
}

const DEFAULT_PAGE_SIZE = 12;

function PCRReportContainer(props: Props) {
  const {
    response: {
      package: { name, image, description, breadcrumb },
      body,
      // reportsData: reports,
    },
  } = props;

  const [pcrReports, setPcrReports] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = React.useState(1);
  const [loading, setLoading] = React.useState(true);
  const controllerRef = React.useRef<AbortController | null>(null);
  const reportListRef = React.useRef<HTMLDivElement>(null);

  const loadPCRReportsList = React.useCallback(
    async (currentPage: number, pageSize: number) => {
      setLoading(true);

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
          limit: pageSize,
        };

        const apiBody = {
          product_type: "PCR",
          ...body,
        };

        const response = await fetchPCRReportsList(apiBody, apiParams, signal);
        if (response && response?.statusCode === 200) {
          const { data, totalPages } = response;
          setPcrReports(data);
          setTotalPages(totalPages);
        } else {
          setPcrReports([]);
          setTotalPages(0);
        }
      } catch (error) {
        if (signal.aborted) return;
        console.error("Error fetching pcr reports:", error);
        setPcrReports([]);
        setTotalPages(0);
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setTotalPages],
  );

  React.useEffect(() => {
    loadPCRReportsList(page, pageSize);
    handleScrollIntoView(reportListRef, "start", "smooth", "start");
  }, [page, pageSize, loadPCRReportsList]);

  return (
    <>
      <Banner h1Text={name} breadcrumb={breadcrumb} />
      <Packaging h2Text={name} image={image} description={description} />
      <PCRCardsList
        ref={reportListRef}
        reports={pcrReports}
        isLoading={loading}
      />
      {totalPages !== 0 && (
        <div className="mb-[50px] stn-pad-x relative z-1 flex items-center justify-center gap-4 text-sm text-gray-700">
          <CustomPagination
            page={page}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={[12, 25, 50]}
            onPageChange={(newPage) => {
              setLoading(true);
              setPage(newPage);
            }}
            onPageSizeChange={(newSize) => {
              setLoading(true);
              setPageSize(newSize);
              setPage(1); // Reset page when pageSize changes
            }}
          />
        </div>
      )}
      {/* {isReportsValid} */}
    </>
  );
}

export default PCRReportContainer;

// const isReportsValid = isArrayValidAndNotEmpty(reports) ? (
//   <>
//     {" "}
//     <PCRCardsList reports={reports} />
//   </>
// ) : (
//   <>
//     <NoSearchResults className="text-center justify-center" />
//   </>
// );
