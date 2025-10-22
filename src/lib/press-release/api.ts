import { ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

const msg = "Error fetching Press Releases";

export async function fetchPressReleases(
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.get(
      "master/mrr/press-release/list",
      {
        params: {
          ...params,
        },
        signal,
      }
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
    console.error(msg, err);
    return null;
  }
}

export async function fetchPressReleaseDetail(
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.get(
      "master/mrr/press-release/view",
      {
        params: {
          ...params,
        },
        signal,
      }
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
    console.error(msg, err);
    return null;
  }
}
