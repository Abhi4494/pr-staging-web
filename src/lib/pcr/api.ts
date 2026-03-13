import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchProducts(params: Record<string, string | number>) {
  try {
    const response = await prLocalClientApi.get(`master/products`, {
      params: {
        ...params,
      },
    });
    return response.data;
  } catch (err) {
    return err;
  }
}

export async function fetchIndustries() {
  try {
    const response = await prLocalClientApi.get(`master/industries`);
    return response.data;
  } catch (err) {
    return err;
  }
}

export async function fetchPostProductsDetail(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>,
) {
  try {
    const response = await prLocalClientApi.post(
      `product/production-cost-report`,
      { ...body },
      {
        params: {
          ...params,
        },
      },
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }
    const { data } = response.data;
    const {
      ProductID: id,
      HeadingForProductionCost: titleSuffix,
      Name: name,
      CategoryID: industry,
      category,
      Url: url,
      PCReportDescription: productOverview,
      TableData: reportDetails,
      KeyQuestion: keyQuestions,
      pcr_seo_data: seoData,
      pcr_report_list: reportList,
      price_section: pricingDetails,
      CreatedDate,
    } = data;

    return {
      id,
      name,
      titleSuffix,
      industry,
      category,
      url,
      productOverview,
      reportDetails,
      keyQuestions,
      seoData,
      reportList,
      pricingDetails,
      CreatedDate,
    };
  } catch (err) {
    // log server-side (optional)
    console.error("fetchPostProductsDetail failed:", err);
    return null;
  }
}

export async function fetchPostProductReportSummary(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/report-summary`,
      { ...body },
      {
        params: {
          ...params,
        },
      },
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }

    const { data } = response.data;

    const {
      PCReportID: id,
      ClusterId: cid,
      CategoryID: Industry,
      CountryID: countryId,
      Quater: quarter,
      Name: name,
      ShortName: shortName,
      ShortDescription: shortDescription,
      Description: description,
      Url: url,
      MetaTitle,
      MetaDescription,
      MetaKeywords,
      MetaTags,
      CanonicalUrl,
      BreadCrumb: breadcrumb,
      IsFollow,
      IsIndex,
      country_data: country,
      category_data: category,
      CreatedDate,
    } = data;

    return {
      reportDetail: {
        id,
        cid,
        Industry,
        countryId,
        quarter,
        name,
        shortName,
        shortDescription,
        breadcrumb,
        description,
        url,
        country,
        category,
        CreatedDate,
      },
      seoData: {
        MetaTitle,
        MetaDescription,
        MetaKeywords,
        MetaTags,
        CanonicalUrl,
        BreadCrumb: breadcrumb,
        IsFollow,
        IsIndex,
      },
    };
  } catch (err) {
    return err;
  }
}

export async function fetchPostReportList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/list`,
      { ...body },
      {
        params: {
          ...params,
        },
        signal,
      },
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }

    const { data, totalPages } = response.data;

    return { data, totalPages };
  } catch (err) {
    return err;
  }
}

export async function fetchPCRReportsList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/list`,
      { ...body },
      {
        params: {
          ...params,
        },
        signal,
      },
    );
    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }

    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }

    // Log other errors
    console.error("Error fetching pcr reports list!!!", err);
    return null;
  }
}
