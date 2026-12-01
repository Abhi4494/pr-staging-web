import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import { isTransientApiError } from "@/utils/apiErrorClassification";

//mrr purchase report
const msg = "Error fetching Data";

// Staging only: when the API lives on another host than the website, the panel's login
// cookie (set on the website's host) can't reach it. Setting NEXT_PUBLIC_CHECKOUT_API_BASE=/api/v1/
// sends the checkout-intent calls same-origin (next.config.ts rewrites them to the API).
// Unset (production / local) => unchanged behaviour (the default API base URL).
const checkoutBaseURL = process.env.NEXT_PUBLIC_CHECKOUT_API_BASE || undefined;

export async function fetchBuyMrrReport(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post(
      "report/mrr/buy-report-summary",
      body,
      {
        params: {
          ...params,
        },
        signal,
      }
    );

    const errorCases =
      response.status !== 200 ||
      response.data === undefined ||
      response.data.statusCode !== 200 ||
      response.data.data === undefined;

    if (!errorCases) {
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
    console.error(msg, err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real report ID hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load MRR report purchase details.");
    }
    return null;
  }
}

export async function fetchBuyMrrReportForm(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {

  try {
    const response = await prLocalClientApi.post("report/mrr/generate-report-stripe-intent",
      body,
      {
        params: {
          ...params,
        },
        signal,
        // send the pr_access login cookie so the API can tie the order to the buyer
        withCredentials: true,
        ...(checkoutBaseURL ? { baseURL: checkoutBaseURL } : {}),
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

export async function fetchBuyPcrReport(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post(
      "report/pcr/buy-report-summary",
      body,
      {
        params: {
          ...params,
        },
        signal,
      }
    );

    const errorCases =
      response.status !== 200 ||
      response.data === undefined ||
      response.data.statusCode !== 200 ||
      response.data.data === undefined;

    if (!errorCases) {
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
    console.error(msg, err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real report/product ID
    // hit by a slow/erroring API rendered the same hard 404 as one that
    // never existed. Throw instead so the page's notFound() is skipped and
    // the nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load PCR report/product purchase details.");
    }
    return null;
  }
}

export async function fetchBuyPcrReportForm(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {

  try {
    const response = await prLocalClientApi.post("report/pcr/generate-report-stripe-intent",
      body,
      {
        params: {
          ...params,
        },
        signal,
        // send the pr_access login cookie so the API can tie the order to the buyer
        withCredentials: true,
        ...(checkoutBaseURL ? { baseURL: checkoutBaseURL } : {}),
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