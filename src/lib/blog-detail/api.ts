import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchBlogDetails(blogName: string) {
  try {
    const resp = await prLocalClientApi.get(`master/blog/view/${blogName}`);
    return resp.data;
  } catch (err) {
    console.error("Error fetching Blog Details: ", err);
    return {
      statusCode: 0,
      message: "Error fetching Blogs!!!",
    };
  }
}
