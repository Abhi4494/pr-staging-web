import CareerFormContainer from "@/components/ui/sections/career-form/CareerFormContainer";
import { API_Job_Listing } from "@/interfaces";
import { fetchJobList } from "@/lib/career/api";
import React from "react";

const CareerForm = async ({
  searchParams,
}: {
  searchParams: Promise<{ careerId: string | string[] | undefined }>;
}) => {
  const { careerId } = await searchParams;
  const validCareerId = typeof careerId === "string" ? careerId : "";

  const apiBody = {
    search_text: "",
    department_id: "", // pass comman seprated value for multiple
    role_id: "", // pass comman seprated value for multiple
    location_id: "", // pass comman seprated value for multiple
    CareerID: validCareerId, // pass comman seprated value for multiple
  };

  let jobDetails: API_Job_Listing | null = null;
  const response = await fetchJobList(apiBody);
  if (
    response &&
    response.statusCode === 200 &&
    response.data &&
    response.data.length === 1
  ) {
    jobDetails = response.data[0];
  }

  return <div>{<CareerFormContainer jobDetails={jobDetails} />}</div>;
};

export default CareerForm;
