import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import prClientApiV2 from "../axios/prApiClientWithoutContent";
import { resolveLanguageCode } from "../lang/queryLanguage";

const APIFORMENDPOINTS = {
  pcrproduct: "form/request-sample/pcr/product",
  pcrreport: "form/request-sample/pcr/report",
  footernewsletter: "form/newsletter/subscribe",
  newsletter: "form/commodity-newsletter/subscribe",
  contact: "form/contact-us-submit",
  requestmrr: "form/request-sample/mrr",
  requestpt: "form/request-sample/price-trend/product",
  applyJob: "form/apply/job",
  // 2026-08-25 — corporate-email step of the v2 popup thank-you flow.
  // Amends the email on an already-submitted lead. Shared by every request-sample
  // variant (MCR / PCR report / PCR product / price trend), which is why the body
  // carries a TypeId: it tells the backend which table the RequestSampleId is in.
  // Body: { ReportId: <RequestSampleId>, company_email, TypeId }
  // Returns: { statusCode, message, isPersonalEmail: boolean, data: [] }
  emailupdate: "form/request-sample/email-update",
};

// 2026-10-13 — backend spec (Abhishek): ONLY these four request-sample
// endpoints accept `language_code` (the lang code of the /{lang}/ page the lead
// came from). Gated here, on the resolved endpoint, so no other form's payload
// (contact-us, newsletter, careers, email-update, ...) changes. Replaces the
// 2026-10-12 `query_language` display-name key that FormProviderV2/PopupFormV2
// used to inject for every form (see resolveLanguageCode).
const LANGUAGE_CODE_ENDPOINTS = new Set<string>([
  APIFORMENDPOINTS.requestmrr,
  APIFORMENDPOINTS.pcrreport,
  APIFORMENDPOINTS.pcrproduct,
  APIFORMENDPOINTS.requestpt,
]);

export async function fetchQuickFormAPI(
  apiEndpoint: string,
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal
) {
  if (apiEndpoint.trim() === "") throw new Error("API endpoint is required");

  const resolvedEndpoint =
    APIFORMENDPOINTS[apiEndpoint as keyof typeof APIFORMENDPOINTS] || apiEndpoint;
  // Client-only (browser submit); "" on the EN tree -> key omitted, payload unchanged.
  const languageCode =
    LANGUAGE_CODE_ENDPOINTS.has(resolvedEndpoint) && typeof window !== "undefined"
      ? resolveLanguageCode(window.location.pathname)
      : "";
  if (languageCode) body = { ...(body ?? {}), language_code: languageCode } as ApiBody;

  try {
    const response = await prLocalClientApi.post(
      `/${
        APIFORMENDPOINTS[apiEndpoint as keyof typeof APIFORMENDPOINTS] ||
        apiEndpoint
      }`,
      body,
      {
        params: {
          ...params,
        },
        signal,
      }
    );
    // return response.data;
    // Check if the response was successful
    if (response && response.status === 200) {
      return response.data;
    } else {
      console.log(response, "error response");
      throw new Error("Failed to submit form. Please try again.");
    }
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "response" in err &&
      err.response &&
      typeof err.response === "object" &&
      "data" in err.response &&
      err.response.data &&
      typeof err.response.data === "object" &&
      "message" in err.response.data &&
      err.response.data.message
    ) {
      console.log(err.response.data, "error response");
      throw new Error(String(err.response.data.message || "An error occurred"));
    } else {
      throw err;
    }
  }
}

export async function fetchFormDataAPI(
  apiEndpoint: string,
  body?: FormData,
  params?: ApiParams,
  signal?: AbortSignal
) {
  if (apiEndpoint.trim() === "") throw new Error("API endpoint is required");

  try {
    const response = await prClientApiV2.post(
      `/${
        APIFORMENDPOINTS[apiEndpoint as keyof typeof APIFORMENDPOINTS] ||
        apiEndpoint
      }`,
      body,
      {
        params: {
          ...params,
        },
        signal,
      }
    );
    // return response.data;
    // Check if the response was successful
    if (response && response.status === 200) {
      return response.data;
    } else {
      console.log(response, "error response");
      throw new Error("Failed to submit form. Please try again.");
    }
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "response" in err &&
      err.response &&
      typeof err.response === "object" &&
      "data" in err.response &&
      err.response.data &&
      typeof err.response.data === "object" &&
      "message" in err.response.data &&
      err.response.data.message
    ) {
      console.log(err.response.data, "error response");
      throw new Error(String(err.response.data.message || "An error occurred"));
    } else {
      throw err;
    }
  }
}

export async function careerFormAPI(body?: FormData, signal?: AbortSignal) {
  try {
    const response = await prClientApiV2.post(`form/apply/job`, body, {
      signal,
    });
    // return response.data;
    // Check if the response was successful
    if (response && response.status === 200) {
      return response.data;
    } else {
      console.log(response, "error response");
      throw new Error("Failed to submit form. Please try again.");
    }
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "response" in err &&
      err.response &&
      typeof err.response === "object" &&
      "data" in err.response &&
      err.response.data &&
      typeof err.response.data === "object" &&
      "message" in err.response.data &&
      err.response.data.message
    ) {
      console.log(err.response.data, "error response");
      throw new Error(String(err.response.data.message || "An error occurred"));
    } else {
      throw err;
    }
  }
}
