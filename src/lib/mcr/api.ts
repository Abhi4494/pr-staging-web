import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
import { withLanguageCode as withLangCode } from "@/lib/localization/api";
// Localized-route support (2026-05-26): the four MCR detail/list endpoints now
// accept an optional `lang_code` field in the POST body that the backend uses
// to swap API-driven strings (titles, descriptions, summary HTML, TOC HTML,
// etc.) to the requested language. EN keeps the legacy behavior — no
// `lang_code` field at all — so existing callers in the un-prefixed
// `/reports/[slug]` tree work without any modification.
//
// Why a separate param instead of forcing callers to pre-merge it into `body`:
//   - existing EN call sites stay untouched (no risk of regressions)
//   - the merge logic ("omit on EN") lives in exactly one place per function
//   - the localized tree just threads `params.lang_code` through and lets
//     this layer decide whether to send it
//
// Pattern: every function takes an optional `langCode` AT THE END so the
// existing positional call sites in EN code continue to compile unchanged.
import type { MCRLangCode } from "./static-translations";
import { isTransientApiError } from "@/utils/apiErrorClassification";

// OLD (preserved per memory rule "never delete old code"):
// export async function fetchMCRReportsList(
//   body?: ApiBody,
//   params?: ApiParams,
//   signal?: AbortSignal
// ) {
export async function fetchMCRReportsList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
  // 4th positional kept optional so EN callers don't need to change.
  langCode?: MCRLangCode,
) {
  try {
    const response = await prLocalClientApi.post(
      "report/mrr/list",
      // OLD: body,
      withLangCode(body, langCode),
      {
        params: {
          ...params,
        },
        signal,
      }
    );

    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.log(err);
    return "";
  }
}

// OLD (preserved per memory rule):
// export async function fetchMCRReportCommonDetails(
//   body?: ApiBody,
//   params?: ApiParams
// ) {
export async function fetchMCRReportCommonDetails(
  body?: ApiBody,
  params?: ApiParams,
  langCode?: MCRLangCode,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/mrr/report-details`,
      // OLD: body,
      withLangCode(body, langCode),
      {
        params: {
          ...params,
        },
      }
    );

    if (response.status === 200 && !!response.data) {
      return response.data;
    }else{
      return null
    }
  } catch (err) {
    console.log(err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the layout's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load MCR report details.");
    }
    return null;
  }
}

// OLD (preserved per memory rule):
// export async function fetchMCRReportSummary(
//   body?: ApiBody,
//   params?: ApiParams
// ) {
export async function fetchMCRReportSummary(
  body?: ApiBody,
  params?: ApiParams,
  langCode?: MCRLangCode,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/mrr/report-summary`,
      // OLD: body,
      withLangCode(body, langCode),
      {
        params: {
          ...params,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    }
  } catch (err) {
    console.log(err);
    return "No Summary Found";
  }
}

// OLD (preserved per memory rule):
// export async function fetchMCRReportTOC(body?: ApiBody, params?: ApiParams) {
export async function fetchMCRReportTOC(
  body?: ApiBody,
  params?: ApiParams,
  langCode?: MCRLangCode,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/mrr/report-toc`,
      // OLD: body,
      withLangCode(body, langCode),
      {
        params: {
          ...params,
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Now Data Found");
    }
  } catch (err) {
    console.log(err);
    return "No Table of Content Found";
  }
}
