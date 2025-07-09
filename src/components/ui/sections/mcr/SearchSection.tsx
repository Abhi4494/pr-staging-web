"use client";

import Button from "../../common/Button";
import Search from "../../common/Search";
import { Col } from "../../containers/Col";
import { H2 } from "../../containers/Header";
import Row from "../../containers/Row";
import Section from "../../containers/Section";

function SearchSection() {
  return (
    <Section
      className="bg-gray-1 border border-gray-4"
      containerClassName="md:py-12 py-6"
    >
      <div className="space-y-1">
        <H2>Check Our Reports -Search by Product</H2>
        <Row className="items-center">
          <Col md={10} xs={12} className="md:w-10/12">
            <Search
              placeHolder={"Search for Products"}
              searchTerm="" // This should be managed by a state in the parent component
              handleChange={(value) => console.log(value)} // Replace with actual handler
              classNames="bg-white"
              inputClassNames="w-full py-3"
              btnClassNames="w-full md:w-auto md:px-8"
            />
          </Col>
          <Col md={2} xs={12} className="md:w-2/12 flex justify-end">
            <Button
              classNames="md:px-8 py-4 text-purple-1 rounded-[10px] border border-purple-1 bg-white"
              label={"View All Reports"}
              link="/industrial-products-list"
            />
          </Col>
        </Row>
      </div>
    </Section>
  );
}

export default SearchSection;
