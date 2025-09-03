import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchPostProducts(params: ApiParams, body: ApiBody) {
  try {
    const response = await prLocalClientApi.post(`/product/list`, body, {
      params: {
        ...params,
      },
    });
    return response.data;
  } catch (err) {
    return err;
  }
}

export async function fetchPostIndustries() {
  const bodyData = { name: "" };
  try {
    const response = await prLocalClientApi.post(
      `master/industries/list`,
      bodyData
    );
    return response.data;
  } catch (err) {
    return err;
  }
}
