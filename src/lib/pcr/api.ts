import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchProducts(params: Record<string, string | number>) {
  try {
    const response = await prLocalClientApi.get(`master/products`, {
      params: {
        ...params,
      },
    });
    return response.data;
  } catch (err) {
    return err;
  }
}

export async function fetchIndustries() {
  try {
    const response = await prLocalClientApi.get(`master/industries`);
    return response.data;
  } catch (err) {
    return err;
  }
}
