import { OnChangeValue } from "@/types";
import Link from "next/link";

type searchProps = {
    searchItem: string;
  setSearchItem: OnChangeValue;
  debouncedSearchResults: (value:string) => void;
};

function SearchProductSection({ searchItem, setSearchItem, debouncedSearchResults }: searchProps) {

    function handleChange(value:string){
        setSearchItem(value);
        debouncedSearchResults(value);

    }

  return (
    <>
      <section className="sticky top-0 shadow-[1px_2px_8px_0px_rgba(218,218,218,0.25)]">
        <div className="stn-pad-x bg-white pb-12 pt-8 relative ">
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
              <button className="bg-purple-1 rounded-[10px] px-10 py-3 border border-transparent hover:border-purple-1 transition hover:bg-white text-white  hover:text-purple-1">
                Search
              </button>
            </div>
          </div>
          <div className="absolute mt-3 flex gap-2">
            {" "}
            <p>
              Click on a product below to check available reports. In case your
              desired product is not available in the list.
            </p>
            <Link href={"#"} className="text-blue-1 font-bold">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default SearchProductSection;
