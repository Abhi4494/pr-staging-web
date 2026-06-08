/**
 * Generic helper for attaching the localized `language_code` payload field.
 *
 * The API contract requires omitting the field for English so legacy EN
 * callers continue to work without modification.
 */
import type { ApiBody } from "@/types";

export function withLanguageCode(
  body: ApiBody | undefined,
  langCode?: string,
): ApiBody | undefined {
  if (!langCode || langCode === "EN") return body;
  return { ...(body ?? {}), language_code: langCode };
}
