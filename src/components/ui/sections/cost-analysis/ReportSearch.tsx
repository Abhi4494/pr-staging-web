import Search from "../../common/Search";
import { useSearch } from "../../common/new_context_providers/SearchContext";

function ReportSearch() {
  const shadow = "shadow-[0_32px_64px_-12px_rgba(16,24,40,0.14)]";

  const { searchTerm, handleStringSearchChange } = useSearch();

  return (
    <>
      <section className="mb-0">
        <div
          className={`relative z-1 bg-white shadow-xl rounded-lg stn-pad-x py-[25px] border border-gray-4 ${shadow}`}
        >
          <div className="flex flex-col ">
            <h2 className="text-lg md:text-2xl font-medium mb-4">
              Production Cost Reports
              <div className="w-27 md:w-36 mt-2 border-b-2 border-black"></div>
            </h2>
            <div className="flex items-center space-x-2">
              <Search
                searchTerm={searchTerm}
                handleChange={handleStringSearchChange}
                placeHolder={"Search for Products"}
                classNames={"w-full"}
                containerClassName="bg-white focus-within:outline outline-purple-1"
                inputClassNames="w-full py-3"
                btnClassNames="w-6/12 md:w-auto md:px-8"
                showButton={false}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ReportSearch;
