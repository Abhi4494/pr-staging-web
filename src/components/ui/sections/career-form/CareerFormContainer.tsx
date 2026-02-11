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
import { useStaticPageData } from "@/hooks/useStaticPageData";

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

  const apiBody = {
    slug: "career-form",
  };

  const defaultH1Text = "Fill The Form";
  const defaultBreadCrumb = "Fill The Form";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  const jobs = data.map((job) => {
    return {
      id: Number(job.CareerID),
      label: job.Name,
      value: job.Name,
    };
  });

  return (
    <>
      <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb} />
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
