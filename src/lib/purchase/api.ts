import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

//mrr purchase report
const msg = "Error fetching Data";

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
    return null;
  }
}
