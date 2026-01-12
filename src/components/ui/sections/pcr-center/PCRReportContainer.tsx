"use client";
import { API_PCR_Reports_List_TYPE } from "@/types";
import Banner from "./Banner";
import Packaging from "../report-center/Packaging";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
// import PCRReportList from "../pcr-reports-search/PCRReportList";
import PCRCardsList from "./PCRCardsList";

interface IndustryWiseFilterReportsResponse {
  ok: boolean;
  package: {
    name: string;
    image: string;
    description: string;
    breadcrumb: string;
  };
  body: {
    category_id: string;
    search_text: string;
  };
  reportsData: API_PCR_Reports_List_TYPE[];
}

interface Props {
  slug?: string;
  response: IndustryWiseFilterReportsResponse;
}

function PCRReportContainer(props: Props) {
  const {
    response: {
      package: { name, image, description, breadcrumb },
      reportsData: reports,
    },
  } = props;

  const isReportsValid = isArrayValidAndNotEmpty(reports) ? (
    <>
      {" "}
      <PCRCardsList reports={reports} />
    </>
  ) : (
    <>
      <NoSearchResults className="text-center justify-center" />
    </>
  );

  return (
    <>
      <Banner h1Text={name} breadcrumb={breadcrumb} />
      <Packaging h2Text={name} image={image} description={description} />
      {isReportsValid}
    </>
  );
}

export default PCRReportContainer;
