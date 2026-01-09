// "use client";

// import { useState } from "react";
import { SetStateAction } from "react";
// import NoSearchResults from "../../common/defaults/NoSearchResults";
import Search from "../../common/Search";
import { Col } from "../../containers/Col";
import { H2 } from "../../containers/Header";
import Row from "../../containers/Row";
import Section from "../../containers/Section";

type Props = {
  searchTerm?: string;
  setSearchTerm?: React.Dispatch<SetStateAction<string>>;
  isDataLoading?: boolean;
  onSearchBtnClick?: () => void;
};

function SearchSection({
  searchTerm,
  setSearchTerm,
  isDataLoading = true,
  onSearchBtnClick,
}: Props) {
  return (
    <Section
      className="bg-white border border-gray-4"
      containerClassName="md:py-15 py-6"
    >
      <div className="space-y-1">
        <H2>Search Our Plant Project Reports</H2>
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
              containerClassName="bg-white focus-within:outline outline-purple-1"
              inputClassNames={`${
                isDataLoading ? "pointer-events-none" : ""
              } w-full py-3`}
              btnClassNames={`w-6/12 md:w-auto md:px-8`}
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
