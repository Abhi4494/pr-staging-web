import { ApiBody, ApiParams } from "@/types";
import prLocalClientApi from "../axios/prLocalClientApi";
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

/**
 * Merge `language_code` into the request body when it represents a non-EN
 * language. Returns the body unchanged for EN / undefined so the legacy
 * payload shape is preserved bit-for-bit on the default tree.
 *
 * Value is sent in the same uppercase form as `MCRLangCode` (e.g. "AR",
 * "ZH-HANS"). Backend accepts either case (confirmed 2026-05-26) so we
 * keep the simpler passthrough and avoid a needless string allocation.
 *
 * Field name is `language_code` (NOT `lang_code`) — backend contract
 * corrected 2026-05-26.
 */
function withLangCode(
  body: ApiBody | undefined,
  langCode?: MCRLangCode,
): ApiBody | undefined {
  if (!langCode || langCode === "EN") return body;
  // OLD (preserved per memory rule): incorrect field name `lang_code`
  // return { ...(body ?? {}), lang_code: langCode };
  return { ...(body ?? {}), language_code: langCode };
}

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
