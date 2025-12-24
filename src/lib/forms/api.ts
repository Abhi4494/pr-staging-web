import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import prClientApiV2 from "../axios/prApiClientWithoutContent";

const APIFORMENDPOINTS = {
  pcrreport: "form/request-sample/pcr/report",
  footernewsletter: "form/newsletter/subscribe",
  contact: "form/contact-us-submit",
  requestmrr: "form/request-sample/mrr",
  requestpt: "form/request-sample/price-trend/product",
  applyJob: "form/apply/job",
};

export async function fetchQuickFormAPI(
  apiEndpoint: string,
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  if (apiEndpoint.trim() === "") throw new Error("API endpoint is required");

  //   console.log(body, typeof body , "lsfdnvw")

  //   for (let [key, value] of (body as FormData).entries()) {
  //   console.log(`${key}: ${value} lsfdnvw`);
  // }

  try {
    const response = await prLocalClientApi.post(
      `/${
        APIFORMENDPOINTS[apiEndpoint as keyof typeof APIFORMENDPOINTS] ||
        apiEndpoint
      }`,
      body,
      {
        params: {
          ...params,
        },
        signal,
      }
    );
    // return response.data;
    // Check if the response was successful
    if (response && response.status === 200) {
      return response.data;
    } else {
      console.log(response, "error response");
      throw new Error("Failed to submit form. Please try again.");
    }
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "response" in err &&
      err.response &&
      typeof err.response === "object" &&
      "data" in err.response &&
      err.response.data &&
      typeof err.response.data === "object" &&
      "message" in err.response.data &&
      err.response.data.message
    ) {
      console.log(err.response.data, "error response");
      throw new Error(String(err.response.data.message || "An error occurred"));
    } else {
      throw err;
    }
  }
}

export async function fetchFormDataAPI(
  apiEndpoint: string,
  body?: FormData,
  params?: ApiParams,
  signal?: AbortSignal
) {
  if (apiEndpoint.trim() === "") throw new Error("API endpoint is required");

  //   console.log(body, typeof body , "lsfdnvw")

  //   for (let [key, value] of (body as FormData).entries()) {
  //   console.log(`${key}: ${value} lsfdnvw`);
  // }

  try {
    const response = await prClientApiV2.post(
      `/${
        APIFORMENDPOINTS[apiEndpoint as keyof typeof APIFORMENDPOINTS] ||
        apiEndpoint
      }`,
      body,
      {
        params: {
          ...params,
        },
        signal,
      }
    );
    // return response.data;
    // Check if the response was successful
    if (response && response.status === 200) {
      return response.data;
    } else {
      console.log(response, "error response");
      throw new Error("Failed to submit form. Please try again.");
    }
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "response" in err &&
      err.response &&
      typeof err.response === "object" &&
      "data" in err.response &&
      err.response.data &&
      typeof err.response.data === "object" &&
      "message" in err.response.data &&
      err.response.data.message
    ) {
      console.log(err.response.data, "error response");
      throw new Error(String(err.response.data.message || "An error occurred"));
    } else {
      throw err;
    }
  }
}

export async function careerFormAPI(body?: FormData, signal?: AbortSignal) {
  try {
    const response = await prClientApiV2.post(`form/apply/job`, body, {
      signal,
    });
    // return response.data;
    // Check if the response was successful
    if (response && response.status === 200) {
      return response.data;
    } else {
      console.log(response, "error response");
      throw new Error("Failed to submit form. Please try again.");
    }
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "response" in err &&
      err.response &&
      typeof err.response === "object" &&
      "data" in err.response &&
      err.response.data &&
      typeof err.response.data === "object" &&
      "message" in err.response.data &&
      err.response.data.message
    ) {
      console.log(err.response.data, "error response");
      throw new Error(String(err.response.data.message || "An error occurred"));
    } else {
      throw err;
    }
  }
}
