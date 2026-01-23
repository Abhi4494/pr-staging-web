// "use client";

// import { useState } from "react";
import { SetStateAction } from "react";
// import NoSearchResults from "../../common/defaults/NoSearchResults";
import Search from "../../common/Search";
import { Col } from "../../containers/Col";
import { H2 } from "../../containers/Header";
import Row from "../../containers/Row";
import Section from "../../containers/Section";
import SearchResults from "../../common/defaults/searchResults";
import { sliceUntil } from "@/utils/helpers";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import CustomLoader from "../../common/loader/LoaderV5";

type SearchResults = {
  id: number;
  image: string;
  title: string;
  discount: number;
  url: string;
  price: string;
  description: {
    headline: string;
    summary: string;
  };
};

type Props = {
  searchTerm?: string;
  setSearchTerm?: React.Dispatch<SetStateAction<string>>;
  isDataLoading?: boolean;
  onSearchBtnClick?: () => void;
  searchResults?: SearchResults[] | null;
};

function SearchSection({
  searchTerm,
  setSearchTerm,
  isDataLoading = true,
  onSearchBtnClick,
  searchResults,
}: Props) {
  return (
    <Section
      className="bg-white border border-gray-4"
      containerClassName="md:py-15 py-6"
    >
      <div className="space-y-1">
        <H2>Search Our Manufacturing Plant Project Reports</H2>
        <p className="text-black-2 my-2">
          Find detailed manufacturing studies by entering a product or report
          title.
        </p>
        <Row className="items-center gap-3 md:gap-0">
          <Col className="w-full">
            <Search
              placeHolder={"Search for Reports"}
              searchTerm={searchTerm} // This should be managed by a state in the parent component
              handleChange={(value) => setSearchTerm?.(value)} // Replace with actual handler
              containerClassName="bg-white border border-purple-1 focus-within:outline outline-purple-1 relative z-12"
              inputClassNames={`${
                isDataLoading ? "pointer-events-none" : ""
              } w-full py-3`}
              btnClassNames={`w-6/12 md:w-auto md:px-8`}
              results={searchResults as SearchResults[]}
              resultComponent={
                <SearchResults<SearchResults>
                  result={searchResults || []}
                  className="grid md:grid-cols-2 gap-6 max-h-60 overflow-auto relative z-9"
                  renderItem={(item, index) => {
                    return (
                      <button
                        key={index}
                        className="text-purple-1 text-left"
                        onClick={() => {
                          setSearchTerm?.(
                            sliceUntil(item.description.headline, "project"),
                          );
                          onSearchBtnClick?.();
                        }}
                      >
                        {item.description.headline}
                      </button>
                    );
                  }}
                />
              }
              noResultComponent={
                searchTerm ? (
                  isDataLoading ? (
                    <div className="p-4 flex items-center justify-center text-center bg-gray-2">
                      <CustomLoader />
                    </div>
                  ) : (
                    <NoSearchResults />
                  )
                ) : (
                  <></>
                )
              }
              //   resultComponent={<div>results</div>}
              //   noResultComponent={<NoSearchResults />}
              buttonType="button"
              onBtnClick={onSearchBtnClick}
              // href={isDataLoading ? "#loading-div" : "#mcr-reports-filter-list"}
            />
          </Col>
        </Row>
      </div>
    </Section>
  );
}

export default SearchSection;

// ${
//                 searchTerm && searchTerm.length >= 3
//                   ? ""
//                   : "opacity-50 hover:bg-purple-1 hover:text-white pointer-events-none"
//               }
