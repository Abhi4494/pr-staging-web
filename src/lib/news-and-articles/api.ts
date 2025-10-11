import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchNewsAndArticles(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  const defaultBody = {
    search_text: "",
    CategoryID: "",
    ArticleType: "", //pass 1 =>Articles or 2=>News
  };

  const apiBody = body ? body : defaultBody;

  try {
    const response = await prLocalClientApi.post(
      "master/news-and-articles/list",
      apiBody,
      {
        params: {
          ...params,
        },
        signal,
      }
    );

    if (signal?.aborted) {
      console.log("API request was aborted.");
      return { statusCode: 0, message: "Request Aborted", err: signal.aborted }; // Custom response on abort
    }

    if (response.status !== 200) {
      throw new Error("API Error");
    }

    if (!response.data) {
      throw new Error("No Data Found");
    }

    return response.data;
  } catch (err) {
    console.log(err);
    return {
      statusCode: 0,
      message: "No Data Found",
      error: err,
    };
  }
}

export async function fetchNewsArticleDetail(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  const defaultBody = {
    url: "",
  };

  const apiBody = body ? body : defaultBody;

  try {
    const response = await prLocalClientApi.post(
      "master/news-and-articles/details",
      apiBody,
      {
        params: {
          ...params,
        },
        signal,
      }
    );

    if (signal?.aborted) {
      console.log("API request was aborted.");
      return { statusCode: 0, message: "Request Aborted", err: signal.aborted }; // Custom response on abort
    }

    if (response.status !== 200) {
      throw new Error("API Error");
    }

    if (!response.data) {
      throw new Error("No Data Found");
    }

    return response.data;
  } catch (err) {
    console.log(err);
    return {
      statusCode: 0,
      message: "No Data Found",
      error: err,
    };
  }
}
