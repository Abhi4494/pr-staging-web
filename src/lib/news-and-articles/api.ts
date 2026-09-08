import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import {
  isTransientApiError,
  isBackendNotFoundDespiteErrorStatus,
} from "@/utils/apiErrorClassification";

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
// NOTE: fetchNewsAndArticles (above, the listing fetcher) is intentionally
// left untouched here — it is not one of the 5 fetchers in scope for this
// transient-vs-genuine-404 fix.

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
    // OLD (preserved per memory rule): return { statusCode: 0, message: "No Data Found", error: err };
    // A transient failure (no response / 5xx) used to collapse to the same
    // "not found"-shaped object as a genuine backend 404, so a real slug hit
    // by a slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    //
    // `master/news-and-articles/details` answers a genuine missing slug
    // with HTTP 500 (not 404) — see isBackendNotFoundDespiteErrorStatus's
    // doc comment. Check that FIRST so a real "News & Articles Details not
    // found" doesn't get misread as a transient outage forever.
    if (!isBackendNotFoundDespiteErrorStatus(err) && isTransientApiError(err)) {
      throw new Error("Temporarily unable to load news article details.");
    }
    return {
      statusCode: 0,
      message: "No Data Found",
      error: err,
    };
  }
}
