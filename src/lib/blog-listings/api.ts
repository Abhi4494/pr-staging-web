import { ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchBlogsList(params: ApiParams) {
  try {
    const resp = await prLocalClientApi.get("master/blog/list", {
      params: {
        ...params,
      },
    });

    return resp.data;

  } catch (err) {
    return { statusCode: 0, message: "error fetching blogs", err: err };
  }
}
