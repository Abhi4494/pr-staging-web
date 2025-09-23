"use client";

import { useState } from "react";
import Button from "../../common/Button";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import Search from "../../common/Search";
import { Col } from "../../containers/Col";
import { H2 } from "../../containers/Header";
import Row from "../../containers/Row";
import Section from "../../containers/Section";

function SearchSection() {

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Section
      className="bg-gray-1 border border-gray-4"
      containerClassName="md:py-15 py-6"
    >
      <div className="space-y-1">
        <H2>Check Our Reports -Search by Product</H2>
        <Row className="flex-wrap items-center gap-3 md:gap-0">
          <Col
            xl={10}
            lg={9}
            md={8}
            xs={12}
            className="w-full md:w-8/12 lg:w-9/12 xl:w-10/12"
          >
            <Search
              placeHolder={"Search for Products"}
              searchTerm={searchTerm} // This should be managed by a state in the parent component
              handleChange={(value) => setSearchTerm(value)} // Replace with actual handler
              containerClassName="bg-white focus-within:outline outline-purple-1"
              inputClassNames="w-full py-3"
              btnClassNames="w-6/12 md:w-auto md:px-8"
              resultComponent={<div>results</div>}
              noResultComponent={<NoSearchResults />}
              buttonType="link"
            />
          </Col>
          <Col
            xl={2}
            lg={3}
            md={4}
            xs={12}
            className="md:w-4/12 lg:w-3/12 xl:w-2/12 flex md:justify-end"
          >
            <Button
              classNames="px-4 md:px-8 py-2 md:py-4 text-center text-purple-1 rounded-[10px] border border-purple-1 bg-white"
              label={"View All Reports"}
              link="/mcr-reports"
            />
          </Col>
        </Row>
      </div>
    </Section>
  );
}

export default SearchSection;
