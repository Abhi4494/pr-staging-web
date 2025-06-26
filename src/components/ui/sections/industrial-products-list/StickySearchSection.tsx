function SearchProductSection() {
  return (
    <>
      <section className="sticky top-0">
        <div className="stn-pad-x bg-white pb-12 pt-8 relative ">
          <div className="space-y-2">
            <h2 className="stn-h2 text-purple-1">All Product Coverage</h2>
            <div className="bg-gray-1 rounded-xl border border-gray-4 px-3 py-2 flex gap-2">
              <input
                type="search"
                placeholder="Search For Reports"
                className="w-full px-4 placeholder:text-gray-6 focus:outline focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-1"
              />
              <button className="bg-purple-1 rounded-[10px] px-10 py-3 border border-transparent hover:border-purple-1 transition hover:bg-white text-white  hover:text-purple-1">
                Search
              </button>
            </div>
          </div>
          <div className="absolute mt-3">
            {" "}
            <p>
              Click on a product below to check available reports. In case your
              desired product is not available in the list
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default SearchProductSection;
