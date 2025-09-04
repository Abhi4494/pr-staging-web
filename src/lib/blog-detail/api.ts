import prLocalClientApi from "../axios/prLocalClientApi";

export async function fetchBlogDetails(blogName: string) {
  try {
    const resp = await prLocalClientApi.get(`master/blog/view/${blogName}`);
    return resp.data;
  } catch (err) {
    return {
      statusCode: 200,
      message: "Error fetching Blogs!!!",
      err: err,
    };
  }
}
