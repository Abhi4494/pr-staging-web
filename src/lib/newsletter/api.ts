import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchNewsLetterFilters(
  params?: ApiParams,
  signal?: AbortSignal,
) {
  try {
    const response = await prLocalClientApi.get(
      "master/commodity-months-years",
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
    console.error("Error fetching Data!", err);
    return null;
  }
}

export async function fetchNewsLetter(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  const defaultBody = {
    search_text: "",
    commodity_type: "", //"Commodity" or "ESG"
    month: "",
    year: "",
  };

  const apiBody = body ? body : defaultBody;

  try {
    const response = await prLocalClientApi.post(
      "master/commodity-newsletter/list",
      apiBody,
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
    console.error("Error fetching Data!", err);
    return null;
  }
}

export async function fetchNewsLetterDetail(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {

  try {
    const response = await prLocalClientApi.post("master/commodity-newsletter/details", body, {
      params: {
        ...params,
      },
      signal,
    });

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
    console.error("Error fetching Data!", err);
    return null;
  }
}
