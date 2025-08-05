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
};

function SearchSection({ searchTerm, setSearchTerm }: Props) {
  return (
    <Section
      className="bg-white border border-gray-4"
      containerClassName="md:py-15 py-6"
    >
      <div className="space-y-1">
        <H2>Check Our Reports -Search by Industrial Product</H2>
        <Row className="items-center gap-3 md:gap-0">
          <Col className="w-full">
            <Search
              placeHolder={"Search for Products"}
              searchTerm={searchTerm} // This should be managed by a state in the parent component
              handleChange={(value) => setSearchTerm?.(value)} // Replace with actual handler
              containerClassName="bg-white focus-within:outline outline-purple-1"
              inputClassNames="w-full py-3"
              btnClassNames="w-6/12 md:w-auto md:px-8"
              //   resultComponent={<div>results</div>}
              //   noResultComponent={<NoSearchResults />}
            />
          </Col>
        </Row>
      </div>
    </Section>
  );
}

export default SearchSection;
