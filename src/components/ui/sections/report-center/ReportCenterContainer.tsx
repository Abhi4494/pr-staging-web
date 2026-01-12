"use client";
import React from "react";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import Banner from "./Banner";
import Packaging from "./Packaging";
import McrCardsList from "./McrCardsList";
import { API_MCR_Reports_List_TYPE } from "@/types";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import NoSearchResults from "../../common/defaults/NoSearchResults";

interface Props {
  ok: boolean;
  package: {
    name:string;
    image: string;
    description: string;
    breadcrumb: string;
  };
  reportsData: API_MCR_Reports_List_TYPE[];
  slug: string;
}

export const [IndustryReportsProvider, useIndustryReportsProvider] =
  createPropsContext<Props>();

function ReportCenterContainer(props: Props) {
  const { name, image, description, breadcrumb } = props.package;

  const isReportsValid = isArrayValidAndNotEmpty(props.reportsData) ? (
    <>
      <McrCardsList reports={props.reportsData} />
    </>
  ) : (
    <>
      <NoSearchResults className="text-center justify-center" />
    </>
  );

  return (
    <>
      <IndustryReportsProvider {...props}>
        <Banner  h1Text={name} breadcrumb={breadcrumb} />
        <Packaging h2Text={name} image={image} description={description} />
        {isReportsValid}
      </IndustryReportsProvider>
    </>
  );
}

export default ReportCenterContainer;
