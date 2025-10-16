import Banner from "@/components/ui/sections/industries/Banner";
import IndusGint from "@/components/ui/sections/industries/IndusGint";
import IndustriesGrid from "@/components/ui/sections/industries/IndustriesGrid";
import { fetchCategories, fetchCounterValues } from "@/lib/common/api";
import { API_COUNTER_TYPE } from "@/types";
// import { notFound } from "next/navigation";
import React from "react";

const Industries = async () => {
  const response = await fetchCategories();
  const categories = Array.isArray(response.data) ? response.data : [];
  const isCategoriesEmpty = categories.length === 0;

  const counterValues = {};
  const counterValuesResp = await fetchCounterValues();
  if (
    typeof counterValuesResp !== "string" &&
    counterValuesResp.statusCode === 200 &&
    counterValuesResp.data
  ) {
    // counterValues = counterValuesResp.data
    Object.assign(counterValues, counterValuesResp.data);
  }

  return (
    <>
      <Banner counterValues={counterValues as API_COUNTER_TYPE} />
      {!isCategoriesEmpty && <IndustriesGrid categories={categories} />}
      <IndusGint />
    </>
  );
};

export default Industries;
