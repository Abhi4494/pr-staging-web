import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import {
  isTransientApiError,
  isBackendNotFoundDespiteErrorStatus,
} from "@/utils/apiErrorClassification";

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
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    //
    // `master/commodity-newsletter/details` answers a genuine missing slug
    // with HTTP 500 (not 404) — see isBackendNotFoundDespiteErrorStatus's
    // doc comment. Check that FIRST so a real "not found" doesn't get
    // misread as a transient outage forever.
    if (!isBackendNotFoundDespiteErrorStatus(err) && isTransientApiError(err)) {
      throw new Error("Temporarily unable to load newsletter details.");
    }
    return null;
  }
}
