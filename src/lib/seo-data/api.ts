import { ApiBody } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchMetadataFromAPI(
  pageSlug?: string,
  body?: ApiBody // Optional body for POST requests
  //   headers?: Record<string, string> // Optional headers (if needed for specific requests)
) {
  try {
    // Make the request: if body is provided, it's a POST; otherwise, it's a GET request
    const response = body
      ? await prLocalClientApi.post(`/${pageSlug ?? ""}`, body) // POST request if body is provided
      : await prLocalClientApi.get(`/${pageSlug ?? ""}`); // GET request if no body is provided

    // console.log(response.data);

    return response.data; // Return the data from the response
  } catch (error) {
    console.error("Error fetching metadata:", error);
    throw new Error("Failed to fetch metadata");
  }
}
