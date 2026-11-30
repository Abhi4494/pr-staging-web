// resolveQueryLanguage — 2026-10-12
//
// SEO team (Ritesh Jha, via Abhishek) flagged that the admin "Inquiries List"
// has no way to tell a lead submitted from a localized page (/es/..., /ja/...)
// apart from one submitted from the EN page — every row's "Query From" column
// just repeats the generic queryType string (e.g. "Price Trend Product").
//
// Fix: read the page language straight off the URL, client-side, instead of
// threading a `lang`/`langCode` prop through every form/popup call site. Every
// localized route family (reports, cost-analysis, production-cost-report-store,
// resource-center) rewrites to `/:lang/:segment/:slug` per next.config.ts — the
// lang code is ALWAYS the first path segment — so this one check covers every
// current and future localized form with zero per-page wiring.
//
// Sent to the backend as its OWN key (`query_language`), not concatenated into
// `query_from_type` — user spec 2026-10-12, so the two can be filtered/reported
// on independently in the admin table.
import { MCR_LANG_CODES_LOWER } from "@/lib/mcr/lang";
import { toBcp47 } from "@/lib/lang/htmlLang";

/**
 * Returns the human-readable language name ("Spanish", "Japanese", ...) for
 * the current page, or "" when the page isn't under a /{lang}/ URL (the EN
 * tree has no prefix) or the segment isn't a recognized language code.
 *
 * Derives the display name via Intl.DisplayNames rather than a hardcoded
 * map — no table to keep in sync as languages are added to MCR_NON_EN_LANG_CODES.
 */
export function resolveQueryLanguage(pathname: string | null | undefined): string {
  if (!pathname) return "";
  const firstSegment = pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";
  if (!MCR_LANG_CODES_LOWER.has(firstSegment)) return "";

  try {
    const displayNames = new Intl.DisplayNames(["en"], { type: "language" });
    return displayNames.of(toBcp47(firstSegment)) || "";
  } catch {
    // Intl.DisplayNames is widely supported, but fall back to "" rather than
    // let a missing/odd environment take the whole submit down.
    return "";
  }
}

// resolveLanguageCode — 2026-10-13
//
// Backend team (Abhishek) asked for the language CODE, not the display name,
// under the key `language_code` on the four request-sample endpoints
// (form/request-sample/mrr, pcr/report, pcr/product, price-trend/product):
// "jab language page se query jaye to uska code jana chahiye". Same URL-derived
// mechanism as resolveQueryLanguage above (lang code is ALWAYS the first path
// segment); returns "" on the EN tree / unrecognized segment so EN payloads
// stay byte-identical. resolveQueryLanguage is kept for the display-name
// variant (no longer wired in).
export function resolveLanguageCode(pathname: string | null | undefined): string {
  if (!pathname) return "";
  const firstSegment = pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";
  return MCR_LANG_CODES_LOWER.has(firstSegment) ? firstSegment : "";
}
