// "use client";

import NoSearchResults from "../../common/defaults/NoSearchResults";
import Search from "../../common/Search";

function PCRReportList() {

  const shadow = "shadow-[0_32px_64px_-12px_rgba(16,24,40,0.14)]"

  return (
    <>
      <section>
        <div className={`bg-white shadow-xl rounded-lg stn-pad-x py-[25px] border border-gray-4 ${shadow}`}>
          <div className="flex flex-col mb-6">
            <h2 className="text-lg md:text-2xl font-medium mb-4">Procurement Resource & Tools</h2>
            <div className="flex items-center space-x-2">
              <Search
                placeHolder={"Search for Products"}
                classNames={"w-full"}
                containerClassName="bg-white focus-within:outline outline-purple-1"
                inputClassNames="w-full py-3"
                btnClassNames="w-6/12 md:w-auto md:px-8"
                noResultComponent={<NoSearchResults />}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PCRReportList;
