"use client";

import React, { useState } from "react";
import Button from "../../common/Button";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import Search from "../../common/Search";
import { Col } from "../../containers/Col";
import { H2 } from "../../containers/Header";
import Row from "../../containers/Row";
import Section from "../../containers/Section";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchMCRReportsList } from "@/lib/mcr/api";
import SearchResults from "../../common/defaults/searchResults";
import { API_MCR_Reports_List_TYPE } from "@/types";
import Btn from "../../common/Btn";
import CustomLoader from "../../common/loader/LoaderV5";

function SearchSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsloading] = useState(false);
  const [searchResults, setSearchResults] = useState<
    API_MCR_Reports_List_TYPE[] | null
  >(null);

  const debouncedResult = useDebounce(async () => {
    setIsloading(true);
    const body = {
      category_id: "",
      search_text: searchTerm,
    };
    const params = {
      page: 1,
      limit: 500,
    };
    const response = await fetchMCRReportsList(body, params);

    if (response.statusCode === 200) {
      setSearchResults(response.data);
      setIsloading(false);
    }
  }, 400);

  React.useEffect(() => {
    if (searchTerm.length < 3) {
      setSearchResults([]);
      return;
    }
    setIsloading(true);
    debouncedResult();
  }, [searchTerm]);

  return (
    <Section
      className="bg-gray-1 border border-gray-4"
      containerClassName="md:py-15 py-6"
    >
      <div className="space-y-1">
        <H2>Explore Our Manufacturing Plant Project Reports</H2>
        <Row className="flex-wrap items-center gap-3 md:gap-0">
          <Col
            xl={10}
            lg={9}
            md={8}
            xs={12}
            className="w-full md:w-8/12 lg:w-9/12 xl:w-10/12"
          >
            <Search
              placeHolder={"Search for Reports"}
              searchTerm={searchTerm} // This should be managed by a state in the parent component
              handleChange={(value) => setSearchTerm(value)} // Replace with actual handler
              containerClassName="bg-white border border-purple-1 focus-within:outline outline-purple-1 relative z-12"
              inputClassNames="w-full py-3"
              btnClassNames={`w-6/12 md:w-auto md:px-8 text-center ${
                searchTerm.length >= 3
                  ? ""
                  : "opacity-50 hover:bg-purple-1! hover:text-white pointer-events-none"
              }`}
              results={searchResults as unknown[]}
              resultComponent={
                <SearchResults<API_MCR_Reports_List_TYPE>
                  result={searchResults || []}
                  className="grid md:grid-cols-2 gap-6 max-h-60 overflow-auto relative z-9"
                  renderItem={(item, index) => {
                    return (
                      <Btn
                        key={index}
                        href={`/reports/${item.Url}`}
                        pressScale={0.98}
                        dim
                        className="text-purple-1"
                      >
                        {item.ShortTitle}
                      </Btn>
                    );
                  }}
                />
              }
              noResultComponent={
                searchTerm.length >= 3 ? (
                  isLoading ? (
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
              buttonType="link"
              href={`/mrrsearch/${searchTerm}`}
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
              link="/reports"
            />
          </Col>
        </Row>
      </div>
    </Section>
  );
}

export default SearchSection;
