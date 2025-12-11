import ReportCenterContainer from "@/components/ui/sections/report-center/ReportCenterContainer";
import { API_Category, API_Req_Params } from "@/interfaces";
import { fetchCategoryDetails } from "@/lib/category-detail/api";
import { fetchMCRReportsList } from "@/lib/mcr/api";
import { UrlParams } from "@/types";
import { notFound } from "next/navigation";
import React, { cache } from "react";

const pageData = cache(async (args: API_Req_Params) => {
  try {
    const industryResponse = await fetchCategoryDetails(args);
    const isIndustryErrorCase =
      industryResponse === null ||
      industryResponse?.statusCode !== 200 ||
      !industryResponse?.data ||
      Object.values(industryResponse.data).length === 0;

    if (isIndustryErrorCase) {
      return null;
    }

    const {
      CategoryId,
      CategoryName: name,
      CategoryImage: image,
      Description: description,
      BreadCrumb: breadcrumb,
    } = industryResponse.data as API_Category;

    const body = {
      category_id: String(CategoryId),
      search_text: "",
    };
    const params = {
      page: 1,
      limit: 500,
    };
    const reportsResponse = await fetchMCRReportsList(body, params);

    const isReportsErrorCase =
      reportsResponse === undefined ||
      reportsResponse === "" ||
      reportsResponse?.statusCode !== 200 ||
      !Array.isArray(reportsResponse.data) ||
      reportsResponse.length === 0;

    return {
      ok: true,
      package: { name, image, description, breadcrumb },
      body,
      reportsData: isReportsErrorCase ? [] : reportsResponse.data,
    };
  } catch (err) {
    console.log(err);
    return null;
  }
});

const ReportCenter = async ({ params }: UrlParams) => {
  const { slug } = await params;

  const response = await pageData({
    body: {
      url: slug,
    },
  });

  if (!response) {
    notFound();
  }

  return (
    <>
      <ReportCenterContainer {...response} slug={slug} />
    </>
  );
};

export default ReportCenter;
