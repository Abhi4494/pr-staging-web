import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchWebSearch(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/websearch", body, {
      params: {
        ...params,
      },
      signal,
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.error("Error fetching Websearch: ", err);
    return null;
  }
}
