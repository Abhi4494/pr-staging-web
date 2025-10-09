import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchCommodityDashboardApi() {
  try {
    const response = await prLocalClientApi.get("master/home");
    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.log(err);
    return new Error("No Data Found!!!");
  }
}
