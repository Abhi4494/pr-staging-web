import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchPostPriceTrendsProductDetail(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>
) {
  try {
    const response = await prLocalClientApi.post(
      "product/price-trend",
      { ...body },
      {
        params: {
          ...params,
        },
      }
    );

    return response.data;
  } catch (err) {
    return err;
  }
}
