"use client";
import React from "react";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import Banner from "./Banner";
import PrCards from "./PrCards";
import { useFetchPressReleases } from "@/hooks/press-releases/usePressReleases";
import { PressRelease } from "@/interfaces";
import { REF, SetState } from "@/types";
import CustomPagination from "../../common/CustomPagination";
import FilterButtons from "./FilterButtons";
import { useStaticPageData } from "@/hooks/useStaticPageData";

type PressReleasesProps = {
  isLoading: boolean;
  setIsLoading: SetState<boolean>;
  page: number;
  setPage: SetState<number>;
  pageSize: number;
  setPageSize: SetState<number>;
  totalPages: number;
  setTotalPages: SetState<number>;
  data: PressRelease[];
  pressReleaseListRef: REF<HTMLDivElement | null>;
  activeFilter: string;
  setActiveFilter: SetState<string>;
  filters: { label: string }[];
};

const DEFAULT_PAGE_SIZE = 9;

const FILTERS = [
  { label: "All" },
  { label: "Prefeasibility Reports" },
  { label: "Plant Project Reports" },
  { label: "Forecasting" },
  { label: "Manufacturing" },
];

export const [PressReleaseProvider, usePressReleasesProps] =
  createPropsContext<PressReleasesProps>();

function PressReleaseContainer() {
  //   const [displayIndustry, setDisplayIndustry] = useState("show");
  const [isLoading, setIsLoading] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = React.useState(1);
  const pressReleaseListRef = React.useRef<HTMLDivElement | null>(null);
  const [activeFilter, setActiveFilter] = React.useState(
    "All",
    // "Prefeasibility Reports"
  );

  function handlePressReleaseRef(action: string) {
    if (!pressReleaseListRef.current) return;
    const sectionRef = pressReleaseListRef.current;
    switch (action) {
      case "scrollIntoView":
        sectionRef.scrollIntoView({
          block: "start",
          behavior: "instant",
        });

        break;
      default:
        break;
    }
  }

  const { data } = useFetchPressReleases({
    page,
    pageSize,
    debounceMs: 300,
    setLoading: setIsLoading,
    setTotalPages,
  });

  // pressreleases
  const apiBody = {
    slug: "pressreleases",
  };

  const defaultH1Text = "Press Release";
  const defaultBreadCrumb = "Press Release";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <>
      <PressReleaseProvider
        {...{
          isLoading,
          setIsLoading,
          totalPages,
          setTotalPages,
          page,
          setPage,
          pageSize,
          setPageSize,
          data,
          pressReleaseListRef,
          filters: FILTERS,
          activeFilter,
          setActiveFilter,
        }}
      >
        <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb} />
        <FilterButtons />
        <PrCards />
        {totalPages !== 0 && (
          <div className="pb-[50px] stn-pad-x relative z-1 flex items-center justify-center gap-4 text-sm text-gray-700">
            <CustomPagination
              page={page}
              totalPages={totalPages}
              pageSize={pageSize}
              pageSizeOptions={[9, 12, 15, 30]}
              onPageChange={(newPage) => {
                setIsLoading(true);
                setPage(newPage);
                handlePressReleaseRef("scrollIntoView");
              }}
              onPageSizeChange={(newSize) => {
                setIsLoading(true);
                setPageSize(newSize);
                setPage(1); // Reset page when pageSize changes
                handlePressReleaseRef("scrollIntoView");
              }}
            />
          </div>
        )}
      </PressReleaseProvider>
    </>
  );
}

export default PressReleaseContainer;
