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
  params?: Record<string, string | number>
) {
  try {
    const response = await prLocalClientApi.post(
      `product/production-cost-report`,
      { ...body },
      {
        params: {
          ...params,
        },
      }
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }
    const { data } = response.data;
    const {
      ProductID: id,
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
    } = data;

    return {
      id,
      name,
      industry,
      category,
      url,
      productOverview,
      reportDetails,
      keyQuestions,
      seoData,
      reportList,
      pricingDetails,
    };
  } catch (err) {
    return err;
  }
}

export async function fetchPostProductReportSummary(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/report-summary`,
      { ...body },
      {
        params: {
          ...params,
        },
      }
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }

    const { data } = response.data;

    const {
      PCReportID: id,
      CategoryID: Industry,
      CountryID: countryId,
      Quater: quarter,
      Name: name,
      ShortName: shortName,
      ShortDescription: shortDescription,
      Description: description,
      Url: url,
      MetaTitle: metaTitle,
      MetaDescription: metaDescription,
      MetaKeywords: metaKeywords,
      MetaTags: metaTags,
      CanonicalUrl: canonicalUrl,
      BreadCrumb: breadcrumb,
      IsFollow,
      IsIndex,
      country_data: country,
      category_data: category,
    } = data;

    return {
      reportDetail: {
        id,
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
      },
      seoData: {
        metaTitle,
        metaDescription,
        metaKeywords,
        metaTags,
        canonicalUrl,
        breadcrumb,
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
  signal?: AbortSignal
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
      }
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
