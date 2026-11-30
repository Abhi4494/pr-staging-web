import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";

const msg = "Error fetching Press Releases";

export async function fetchJobList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/job/list", body, {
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
    console.error(msg, err);
    return null;
  }
}

export async function fetchJobRoles(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/job/roles", body, {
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
    console.error(msg, err);
    return null;
  }
}
export async function fetchJobLocations(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/job/locations", body, {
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
    console.error(msg, err);
    return null;
  }
}
export async function fetchJobDepartments(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  try {
    const response = await prLocalClientApi.post("master/job/departments", body, {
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
    console.error(msg, err);
    return null;
  }
}
