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
}

function CareerFormContainer(props: Props) {
  const { jobDetails } = props;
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
      <Banner />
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
