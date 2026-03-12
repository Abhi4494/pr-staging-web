"use client";

import {
  useFetchJobDepartments,
  useFetchJobLocations,
  useFetchJobRoles,
  useFetchOpportunity,
} from "@/hooks/career/useExploreOpportunities";
import Banner from "./Banner";
import JobSubmitForm from "./JobForm";
import { API_Job_Listing } from "@/interfaces";

interface Props {
  jobDetails: API_Job_Listing | null;
  h1Text?: string;
  breadCrumb?: string;
}

function CareerFormContainer(props: Props) {
  const { jobDetails, h1Text = "Fill The Form", breadCrumb = "Fill The Form" } = props;
  const { data = [] } = useFetchOpportunity({});
  //   const { data: job = [] } = useFetchOpportunity({ careerId: validCareerId });
  const { data: roles = [] } = useFetchJobRoles({});
  const { data: locations = [] } = useFetchJobLocations({});
  const { data: departments = [] } = useFetchJobDepartments({});

  const jobs = data.map((job) => {
    return {
      id: Number(job.CareerID),
      label: job.Name,
      value: job.Name,
    };
  });

  return (
    <>
      <Banner h1Text={h1Text} breadCrumb={breadCrumb} />
      <JobSubmitForm
        jobDetails={jobDetails}
        jobs={jobs}
        roles={roles}
        locations={locations}
        departments={departments}
      />
    </>
  );
}

export default CareerFormContainer;
