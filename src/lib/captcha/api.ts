import { ApiParams } from "@/types";
import axios from "axios";

export async function fetchCaptcha(params?: ApiParams, signal?: AbortSignal) {
  try {
    const response = await axios.get("/api/captcha/generate", {
      params: {
        ...params,
      },
      signal,
    });
    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No Captcha Found", response.status);
    return null;
  } catch (error) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }
    console.error("Error fetching CAPTCHA:", error);
    return null;
  }
}

export async function verifyCaptcha(params?: ApiParams, signal?: AbortSignal) {
  try {
    const response = await axios.get("/api/captcha/verify", {
      params: {
        ...params,
      },
      signal,
    });
    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }
    // If status is not 200 or data is undefined
    console.error("No Captcha Found", response.status);
    return null;
  } catch (error) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }
    console.error("Error fetching CAPTCHA:", error);
    return null;
  }
}
