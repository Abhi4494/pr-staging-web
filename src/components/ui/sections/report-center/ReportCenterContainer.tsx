"use client";
import React from "react";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import Banner from "./Banner";
import Packaging from "./Packaging";
import McrCardsList from "./McrCardsList";
// import { API_MCR_Reports_List_TYPE } from "@/types";
import CustomPagination from "../../common/CustomPagination";
// import { isArrayValidAndNotEmpty } from "@/utils/helpers";
// import NoSearchResults from "../../common/defaults/NoSearchResults";

interface Props {
  ok: boolean;
  package: {
    name: string;
    image: string;
    description: string;
    breadcrumb: string;
  };
  // reportsData: API_MCR_Reports_List_TYPE[];
  body: {
    category_id: string;
    search_text: string;
  };
  slug: string;
}
const DEFAULT_PAGE_SIZE = 12;

export const [IndustryReportsProvider, useIndustryReportsProvider] =
  createPropsContext<Props>();

function ReportCenterContainer(props: Props) {
  const { name, image, description, breadcrumb } = props.package;
  const { body } = props;

  const [mcrReports, setMcrReports] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = React.useState(1);
  const [loading, setLoading] = React.useState(true);
  const controllerRef = React.useRef<AbortController | null>(null);

  const reportsListRef = React.useRef<HTMLDivElement>(null);

  const fetchProductList = React.useCallback(
    async (currentPage: number, pageSize: number) => {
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
          body: JSON.stringify(body),
          signal,
        });

        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
        const { data, totalPages } = await res.json();

        setMcrReports(data);
        setTotalPages(totalPages);
      } catch (error) {
        if (signal.aborted) return;
        console.error("Error fetching products:", error);
        setMcrReports([]);
        setTotalPages(0);
        // console.error(error);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  React.useEffect(() => {
    fetchProductList(page, pageSize);
  }, [page, pageSize, fetchProductList]);

  return (
    <>
      <IndustryReportsProvider {...props}>
        <Banner h1Text={name} breadcrumb={breadcrumb} />
        <Packaging h2Text={name} image={image} description={description} />
        <McrCardsList
          ref={reportsListRef}
          reports={mcrReports}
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
      </IndustryReportsProvider>
    </>
  );
}

export default ReportCenterContainer;

// const isReportsValid = isArrayValidAndNotEmpty(props.reportsData) ? (
//   <>
//     <McrCardsList reports={props.reportsData} />
//   </>
// ) : (
//   <>
//     <NoSearchResults className="text-center justify-center" />
//   </>
// );
