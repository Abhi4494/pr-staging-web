import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchCommodityDashboardApi() {
  try {
    const response = await prLocalClientApi.get("master/home");
    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.error("Error fetching Commodity Dashboard: ", err);
    return null;
  }
}
