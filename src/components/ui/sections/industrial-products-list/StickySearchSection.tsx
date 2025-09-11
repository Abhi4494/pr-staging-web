import { OnChangeValue } from "@/types";
import React from "react";

type searchProps = {
  searchItem: string;
  setSearchItem: OnChangeValue;
  debouncedSearchResults?: (value: string) => void;
  applyShadow: boolean;
  topRef: React.Ref<HTMLDivElement>;
};

function SearchProductSection({
  searchItem,
  setSearchItem,
  debouncedSearchResults,
  applyShadow,
  topRef,
}: searchProps) {
  function handleChange(value: string) {
    setSearchItem(value);
    debouncedSearchResults?.(value);
  }

  return (
    <>
      <section
        ref={topRef}
        className={`sticky top-0 mb-0 ${
          applyShadow
            ? "shadow-[1px_2px_8px_0px_rgba(218,218,218,0.25)]"
            : "not-apply"
        } `}
      >
        <div className="stn-pad-x bg-white pb-4 pt-8 relative ">
          <div className="space-y-2">
            <h2 className="stn-h2 text-purple-1">All Product Coverage</h2>
            <div className="bg-gray-1 rounded-xl border border-gray-4 px-3 py-2 flex gap-2">
              <input
                type="search"
                value={searchItem}
                placeholder="Search For Reports"
                className="w-full px-4 placeholder:text-gray-6 focus:outline focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-1"
                onChange={(e) => handleChange(e.target.value)}
              />
              <button className="bg-purple-1 rounded-[10px] px-4 lg:px-10 py-2 lg:py-3 border border-transparent hover:border-purple-1 transition hover:bg-white text-white  hover:text-purple-1">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SearchProductSection;
