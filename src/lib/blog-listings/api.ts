import { ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchBlogsList(params?: ApiParams, signal?: AbortSignal) {
  try {
    const resp = await prLocalClientApi.get("master/blog/list", {
      params: {
        ...params,
      },
      signal,
    });

    if (resp.status !== 200) {
      throw new Error("API Error");
    }

    if (!resp.data) {
      throw new Error("No Data Found");
    }

    return resp.data;
  } catch (err) {
    console.error("Error fetching Blogs List: ", err);
    return { statusCode: 0, message: "error fetching blogs" };
  }
}
