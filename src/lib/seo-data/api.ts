import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

const msg = "error fetching seo data from api";

export async function fetchMetadataFromAPI(
  pageSlug?: string,
  body?: ApiBody, // Optional body for POST requests
  //   headers?: Record<string, string> // Optional headers (if needed for specific requests)
) {
  try {
    // Make the request: if body is provided, it's a POST; otherwise, it's a GET request
    const response = body
      ? await prLocalClientApi.post(`/${pageSlug ?? ""}`, body) // POST request if body is provided
      : await prLocalClientApi.get(`/${pageSlug ?? ""}`); // GET request if no body is provided

    return response.data; // Return the data from the response
  } catch (error) {
    console.error("Error fetching metadata:", error);
    throw new Error("Failed to fetch metadata");
  }
}

export async function fetchSeoData(
  body: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  try {
    const response = await prLocalClientApi.post(
      "master/get-static-page-seo-details",
      body,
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
    console.error(msg, err);
    return null;
  }
}

export async function fetchHeadScript() {
  try {
    const response = await prLocalClientApi.get(
      "master/seo-setting",
    );

    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    // Log other errors
    console.error(msg, err);
    return null;
  }
}

// Backs /llms.txt (src/app/(site)/(public)/llms.txt/route.ts). Admin panel
// upload endpoint; returns 404 when no file has been uploaded (or it was
// removed) — that's a normal "nothing uploaded yet" state, not an error, so
// it's handled the same way as any other non-200 below (fall through to null).
// Response shape: { statusCode, message, data: "<raw markdown string>" }.
export async function fetchLlmsTxt(): Promise<string | null> {
  try {
    const response = await prLocalClientApi.get("master/llms-txt");

    if (response.status === 200 && typeof response.data?.data === "string") {
      return response.data.data;
    }
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    console.error("error fetching llms.txt data from api", err);
    return null;
  }
}
