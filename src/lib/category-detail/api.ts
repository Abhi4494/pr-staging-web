import { API_Req_Params } from "@/interfaces";
import prLocalClientApi from "../axios/prLocalClientApi";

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
    return null;
  }
}
