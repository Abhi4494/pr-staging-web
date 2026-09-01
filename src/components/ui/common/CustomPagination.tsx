import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Btn from "@/components/ui/common/Btn";

interface PaginationComponentProps {
  page: number;
  totalPages: number;
  pageSize: number;
  pageSizeOptions?: number[];
  onPageChange: (newPage: number) => void;
  onPageSizeChange: (newSize: number) => void;
}

export default function CustomPagination({
  page,
  totalPages,
  pageSize,
  pageSizeOptions = [10, 25, 50],
  onPageChange,
  onPageSizeChange,
}: PaginationComponentProps) {
  const renderPages = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (page >= 4) pages.push("...");

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (page <= totalPages - 3) pages.push("...");

      pages.push(totalPages);
    }

    return pages.map((pg, i) =>
      pg === "..." ? (
        <span
          key={`ellipsis-${i}`}
          className="px-3 py-1 rounded border border-gray-iv text-black-2"
        >
          ...
        </span>
      ) : (
        <Btn
          key={pg}
          onClick={() => onPageChange(pg)}
          pressScale={0.98}
          className={`px-3 py-1 rounded ${
            pg === page
              ? "bg-purple-1 text-white font-bold hover:bg-purple-2"
              : "border border-gray-iv text-black-2 hover:bg-gray-100"
          }`}
        >
          {pg}
        </Btn>
      )
    );
  };

  return (
    <div className="pagination flex flex-col md:flex-row justify-between gap-4 items-center">
      {/* Page Controls */}
      <div className="flex gap-2 items-center mob-lg:flex-wrap mob-lg:justify-center">
        <Btn
          className="flex items-center gap-1 px-3 py-1 border border-gray-300 rounded disabled:opacity-40"
          disabled={totalPages === 1 || page === 1}
          onClick={() => onPageChange(page - 1)}
          pressScale={0.98}
        >
          <ChevronLeftIcon className="w-4 h-4" />
          <span className="hidden md:inline">Back</span>
        </Btn>

        {renderPages()}

        <Btn
          className="flex items-center gap-1 px-3 py-1 border border-gray-300 rounded disabled:opacity-40"
          disabled={totalPages === 1 || page === totalPages}
          onClick={() => onPageChange(page + 1)}
          pressScale={0.98}
        >
          <span className="hidden md:inline">Next</span>
          <ChevronRightIcon className="w-4 h-4" />
        </Btn>
      </div>

      {/* Page Size */}
      <div className="flex items-center gap-2 text-sm text-black-2">
        <span>Results per page:</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border border-gray-iv rounded px-2 py-1"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
