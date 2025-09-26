import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchMCRReportsList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("report/mrr/list", body, {
      params: {
        ...params,
      },
      signal,
    });

    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.log(err);
    return "";
  }
}

export async function fetchMCRReportSummary(
  body?: ApiBody,
  params?: ApiParams
) {
  try {
    const response = await prLocalClientApi.post(
      `report/mrr/report-summary`,
      body,
      {
        params: {
          ...params,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.log(err);
    return "No Summary Found";
  }
}

export async function fetchMCRReportTOC(body?: ApiBody, params?: ApiParams) {
  try {
    const response = await prLocalClientApi.post(
      `report/mrr/report-toc`,
      body,
      {
        params: {
          ...params,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Now Data Found");
    }
  } catch (err) {
    console.log(err);
    return "No Table of Content Found";
  }
}
