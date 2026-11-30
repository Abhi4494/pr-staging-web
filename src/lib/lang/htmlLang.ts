// ============================================================================
// htmlLang — the <html lang> / <html dir> values for the localized route tree.
//
// Kept in its own tiny module (rather than in src/lib/mcr/lang.ts) because
// mcr/lang.ts is imported by next.config.ts at BUILD time, where Next has
// minimal module resolution — that file has to stay dependency-free, and this
// concern has nothing to do with the rewrite regex it exists to generate.
//
// Consumed by src/app/(lang)/language_pages/[lang_code]/layout.tsx, which is
// the root layout for every `/{lang}/...` URL and therefore the ONE place that
// renders <html> for those pages.
// ============================================================================

/**
 * URL segments that must render right-to-left. `ar` and `he` are the two that
 * exist in MCR_NON_EN_LANG_CODES today; `fa` / `ur` are listed so the set is
 * already correct if either is ever added. Everything else is LTR.
 */
export const RTL_LANGS: ReadonlySet<string> = new Set(["ar", "he", "fa", "ur"]);

/**
 * Our URL convention is all-lowercase (`/zh-hans/reports/...`) but the `lang`
 * attribute should carry a well-formed BCP-47 tag, where the SCRIPT subtag is
 * title-case (`zh-Hans`). Only one multi-subtag code exists today, so an
 * explicit map is clearer (and cheaper) than a generic parser.
 */
const BCP47_OVERRIDES: Readonly<Record<string, string>> = {
  "zh-hans": "zh-Hans",
  "zh-hant": "zh-Hant",
};

/**
 * Convert a lowercase URL segment to the tag we put on <html lang>.
 * Callers should have already validated the segment with `normalizeLangCode`
 * so an arbitrary path segment can never reach the rendered attribute.
 */
export function toBcp47(urlSeg: string): string {
  const lower = urlSeg.toLowerCase();
  return BCP47_OVERRIDES[lower] ?? lower;
}

/**
 * MASTER SWITCH for the `dir` attribute — DELIBERATELY OFF (2026-08-26).
 *
 * `dir="rtl"` on <html> mirrors the ENTIRE page: every `ml-*` / `pl-*` /
 * `left-*` / `text-left` in the codebase flips, and this codebase uses
 * physical Tailwind utilities almost everywhere (no `ms-*`/`ps-*`/`start-*`
 * logical properties, no `rtl:` variants). Turning it on today would trade a
 * correct-but-invisible attribute for a visibly broken layout on /ar/ and
 * /he/ pages — a strictly worse bug than the one this split fixes.
 *
 * The mapping below is kept wired and correct so this is a ONE-LINE switch
 * (`true`) once the CSS has been made direction-agnostic. Until then every
 * localized page renders `dir="ltr"`, which is what it already rendered
 * before the split (inherited from the root layout's default).
 */
export const ENABLE_RTL_DIR = false;

/**
 * Text direction for a lowercase URL segment. Returns "ltr" for every language
 * while ENABLE_RTL_DIR is false — see the note above.
 */
export function dirForLang(urlSeg: string): "ltr" | "rtl" {
  if (!ENABLE_RTL_DIR) return "ltr";
  return RTL_LANGS.has(urlSeg.toLowerCase()) ? "rtl" : "ltr";
}
