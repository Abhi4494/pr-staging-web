import prLocalClientApi from "../axios/prLocalClientApi";
import {
  isTransientApiError,
  isBackendNotFoundDespiteErrorStatus,
} from "@/utils/apiErrorClassification";

export async function fetchBlogDetails(blogName: string) {
  try {
    const resp = await prLocalClientApi.get(`master/blog/view/${blogName}`);
    return resp.data;
  } catch (err) {
    console.error("Error fetching Blog Details: ", err);
    // OLD (preserved per memory rule): return { statusCode: 0, message: "Error fetching Blogs!!!" };
    // A transient failure (no response / 5xx) used to collapse to the same
    // "not found"-shaped object as a genuine backend 404, so a real slug hit
    // by a slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    //
    // `master/blog/view` answers a genuine missing slug with HTTP 500 (not
    // 404) — see isBackendNotFoundDespiteErrorStatus's doc comment. Check
    // that FIRST so a real "Blog Details not found" doesn't get misread as
    // a transient outage forever (not just during a real one).
    if (!isBackendNotFoundDespiteErrorStatus(err) && isTransientApiError(err)) {
      throw new Error("Temporarily unable to load blog details.");
    }
    return {
      statusCode: 0,
      message: "Error fetching Blogs!!!",
    };
  }
}
