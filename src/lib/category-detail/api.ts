import { API_Req_Params } from "@/interfaces";
import prLocalClientApi from "../axios/prLocalClientApi";
import { isTransientApiError } from "@/utils/apiErrorClassification";

const msg = "Error fetching Industry Details";

export async function fetchCategoryDetails({
  body,
  params,
  signal,
}: API_Req_Params = {}) {
  try {
    const response = await prLocalClientApi.post(
      "master/industries/details",
      body,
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
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load category details.");
    }
    return null;
  }
}
