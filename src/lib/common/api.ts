import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import { isTransientApiError } from "@/utils/apiErrorClassification";

export async function fetchPostProducts(
  params: ApiParams,
  body: ApiBody,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post(`/product/list`, body, {
      params: {
        ...params,
      },
      signal,
    });
    return response.data;
  } catch (err) {
    console.error("Error fetching Products: ", err);
    return null;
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
    console.error("Error fetching Industries: ", err);
    return null;
  }
}

export async function fetchCategories(name?: string) {
  const bodyData = { name: name || "" };
  try {
    const response = await prLocalClientApi.post(
      `master/industries/list`,
      bodyData
    );

    const errorCases =
      response.status === 200 &&
      response.data !== undefined &&
      response.data.data !== undefined &&
      Array.isArray(response.data.data) &&
      response.data.data.length !== 0;

    if (errorCases) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    // Log other errors
    console.error("Error fetching Categories: ", err);
    return null;
  }
}

export async function fetchTestimonials() {
  try {
    const response = await prLocalClientApi.get(`master/testimonial/list`);
    return response.data;
  } catch (err) {
    console.error("Error fetching Testimonials: ", err);
    return { statusCode: 0, message: "Error fetching Testimonials" };
  }
}

export async function fetchPostPricingDetails(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>
) {
  try {
    const response = await prLocalClientApi.post(
      "master/price-section",
      { ...body },
      {
        params: {
          ...params,
        },
      }
    );

    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }

    const { data } = response.data;

    return data;
  } catch (err) {
    console.error("Error fetching Pricing Details: ", err);
    return null;
  }
}

export async function fetchCounterValues() {
  try {
    const response = await prLocalClientApi.get("master/setting");

    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }
    return response.data;
  } catch (err) {
    console.log(err);
    return "No Data Found";
    // return {
    //   statusCode: 200,
    //   message: "Setting Data",
    //   data: {
    //     total_products: 3137,
    //     total_pcr_reports: 1857,
    //     total_mrr_reports: 689,
    //     total_industries: 109,
    //     total_countries: 79,
    //     happy_customers: 1000,
    //     Subscriptions: 80,
    //   },
    // };
  }
}

//Client List API
export async function fetchClientLogos() {
  try {
    const response = await prLocalClientApi.get(`master/client/list`);

    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }
    return response.data;
  } catch (err) {
    console.log(err);
    return "Error fetching Clients";
  }
}

export async function fetchRedirectUrl(name?: string) {
  const bodyData = { old_url: name || "" };
  try {
    const response = await prLocalClientApi.post(
      `master/get-redirect-url`,
      bodyData
    );

    const errorCases =
      response.status !== 200 ||
      response.data === undefined ||
      response.data.statusCode !== 200 ||
      response.data.data === undefined;

    if (!errorCases) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    // console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    // Log other errors
    if (false) console.error("Error fetching Categories: ", err);
    return null;
  }
}

export async function fetchPostPricingDetailsV2(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>
) {
  try {
    const response = await prLocalClientApi.post(
      "master/price-section",
      { ...body },
      {
        params: {
          ...params,
        },
      }
    );

    const errorCases =
      response.status === 200 &&
      response.data !== undefined &&
      response.data.data !== undefined &&
      Array.isArray(response.data.data) &&
      response.data.data.length !== 0;

    if (errorCases) {
      return response.data;
    }

    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    // Log other errors
    console.error("Error fetching Categories: ", err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real cluster/product ID
    // hit by a slow/erroring pricing API rendered the same hard 404 as one
    // that never existed. Throw instead so the purchase page's notFound()
    // is skipped and the nearest error.tsx boundary renders "Something
    // went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load pricing details.");
    }
    return null;
  }
}

export async function fetchTagsList(
  body: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/tag/list", body, {
      params: {
        ...params,
      },
      signal,
    });

    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }

    // Log other errors
    console.error("Error fetching Data!", err);
    return null;
  }
}

export async function fetchNewsTagDetail(
  body: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/tag/details", {...body, tag_for:"News"}, {
      params: {
        ...params,
      },
      signal,
    });

    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }

    // Log other errors
    console.error("Error fetching Data!", err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load news tag details.");
    }
    return null;
  }
}

export async function fetchBlogTagDetail(
  body: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/tag/details",  {...body, tag_for:"Blog"}, {
      params: {
        ...params,
      },
      signal,
    });

    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }

    // Log other errors
    console.error("Error fetching Data!", err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the page's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load blog tag details.");
    }
    return null;
  }
}
