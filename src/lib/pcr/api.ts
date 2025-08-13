import prLocalClientApi from "../axios/prlocalClientApi";

export async function fetchProducts(params: Record<string, string | number>) {
 
  try {
    const response = await prLocalClientApi.get(`master/products`,{
        params: {
            ...params
        }
    });
    return response.data;
  } catch (err) {
    return err;
  }
}
