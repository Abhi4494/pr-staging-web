/**
 * MCR localized-route helpers.
 *
 * Single source of truth for:
 *   1. The set of language codes that participate in localized /reports URLs
 *      (everything in MCRLangCode EXCEPT 'EN' — English keeps its un-prefixed
 *      URL, see decision log in CLAUDE.md / commit history).
 *   2. The regex source that next.config.ts feeds into its rewrites and that
 *      the middleware uses to decide "is this segment a known lang code or a
 *      real report slug?".
 *   3. The lowercase ↔ uppercase mapping helper `normalizeLangCode`, since the
 *      URL convention is lowercase (e.g. /reports/ar/...) but `MCRLangCode`
 *      and `MCR_STATIC` keys are uppercase ('AR').
 *   4. `pathForReport` — single URL builder used by canonical/hreflang/breadcrumb
 *      generators so the lang-prefix rule lives in exactly one place.
 *
 * Keep this file dependency-free apart from the type import — it's read by
 * `next.config.ts` at build time, where Next has minimal module resolution.
 */
// IMPORTANT: `type`-only import — TypeScript erases type imports at compile
// time, so nothing from static-translations.ts is loaded at runtime. The
// full MCR_STATIC table (~200 KB) is therefore NEVER pulled in by any code
// that imports lang.ts, server or client.
//
// English fallback for missing `static_words` keys lives INLINE at each
// call site (`staticWords?.key || 'English'`) — `||` (not `??`) so an
// empty-string API value also falls back to EN. We deliberately avoid a
// centralized EN table so importing this module has zero data-size cost.
import type { MCRLangCode, MCRStaticKey } from './static-translations';

/**
 * All language codes that participate in localized URLs. EN is intentionally
 * excluded — English stays at `/reports/[slug]` with no prefix.
 *
 * NOTE: This list is derived from MCRLangCode (see static-translations.ts).
 * If a new code is added to MCRLangCode, add it here too (TS will not catch
 * the omission because we can't programmatically enumerate a union type at
 * runtime).
 */
export const MCR_NON_EN_LANG_CODES: readonly MCRLangCode[] = [
  'AR', 'BG', 'CS', 'DA', 'DE', 'EL', 'ES', 'ET', 'FI', 'FR',
  'HE', 'HU', 'ID', 'IT', 'JA', 'KO', 'LT', 'LV', 'NB', 'NL',
  'PL', 'RO', 'RU', 'SK', 'SL', 'SV', 'TH', 'TR', 'UK', 'VI',
  'MS', 'ZH', 'ZH-HANS',
] as const;

/**
 * Lowercase form of the above — what we expect to see in URLs.
 * Set lookups are O(1); used by `normalizeLangCode` to decide whether an
 * arbitrary URL segment is a real language code.
 */
export const MCR_LANG_CODES_LOWER: ReadonlySet<string> = new Set(
  MCR_NON_EN_LANG_CODES.map((c) => c.toLowerCase()),
);

/**
 * Regex source (no leading `^`/trailing `$`) suitable for embedding in a
 * Next.js path-to-regexp pattern, e.g.:
 *   `/:lang(${MCR_LANG_REGEX_SOURCE})/reports/:slug`
 *
 * Generated from MCR_NON_EN_LANG_CODES so it can never drift out of sync.
 * Longer codes ('zh-hans') are placed first to prevent the regex engine from
 * greedily matching the shorter prefix ('zh') and leaving '-hans' stranded.
 *
 * Example output: `zh-hans|ar|bg|cs|...|zh`
 */
export const MCR_LANG_REGEX_SOURCE: string = MCR_NON_EN_LANG_CODES
  .map((c) => c.toLowerCase())
  // Sort by length DESC so multi-segment codes like 'zh-hans' win over 'zh'
  .sort((a, b) => b.length - a.length)
  .join('|');

/**
 * Convert a URL segment (always lowercase per our convention) to the
 * uppercase MCRLangCode used by static-translations + API bodies.
 *
 * Returns null when the segment is not a known language code — callers can
 * use that as their signal that the segment is actually a report slug and
 * the request should fall through to the default (EN) tree.
 */
export function normalizeLangCode(urlSeg: string): MCRLangCode | null {
  if (!urlSeg) return null;
  const lower = urlSeg.toLowerCase();
  if (!MCR_LANG_CODES_LOWER.has(lower)) return null;
  // Special-case the only multi-segment code: 'zh-hans' → 'ZH-HANS'.
  // All other codes are pure A-Z so toUpperCase() is correct.
  return lower.toUpperCase() as MCRLangCode;
}

/**
 * Build a canonical report URL for a given slug+lang+optional tab.
 * EN stays un-prefixed at `/reports/{slug}`; every other language puts the
 * lowercase lang code at the ROOT, before a literal `reports` segment —
 * `/{lang}/reports/{slug}` (restructure 2026-05-29).
 *
 * Callers: canonical/hreflang tag generation, sitemap, internal links from
 * the localized tree back to itself.
 */
export function pathForReport(
  slug: string,
  lang: MCRLangCode = 'EN',
  tab?: string,
): string {
  const tabPart = tab ? `/${tab}` : '';
  if (lang === 'EN') return `/reports/${slug}${tabPart}`;
  // OLD (commented per memory rule — lang AFTER the 'reports' segment):
  //   return `/reports/${lang.toLowerCase()}/${slug}${tabPart}`;
  // NEW (restructure 2026-05-29): lang code at ROOT, literal 'reports' after.
  // Single source of truth — canonical + hreflang (buildHreflangAlternates)
  // both flow through here, so this one line flips every generated URL.
  return `/${lang.toLowerCase()}/reports/${slug}${tabPart}`;
}

// ===========================================================================
// hreflang / language_versions helpers (2026-05-26)
// ---------------------------------------------------------------------------
// The /report/mrr/report-details endpoint includes a `language_versions[]`
// array listing every language the report has been translated into, plus an
// `hreflang` field that's already in Next.js-metadata-ready form ("x-default"
// for EN, ISO codes like "es" for others). We use this to populate
// `alternates.languages` so search engines see reciprocal translation links
// on every variant.
//
// We deliberately IGNORE the API's `canonical_url` field when building the
// per-language URLs because (at the time of writing 2026-05-26) the API
// returns the localized canonical in a different URL scheme than the routes
// this codebase actually serves:
//   - API ES canonical:  /es/report/{slug}   (lang BEFORE 'report', singular)
//   - This codebase:     /reports/es/{slug}  (lang AFTER 'reports', plural)
// We trust the slug (`url` field) and the language code, and compose the
// URL ourselves via pathForReport() — single source of truth.
// ===========================================================================

/**
 * Shape of one entry in `data.language_versions[]` on the report-details
 * response. See dummy/mrr_details_probe_v2_localized.json for a real sample.
 *
 * Field meanings:
 *   - ReportId: backend's row id for this language variant (debug-useful, not
 *     consumed by metadata generation).
 *   - language_code: uppercase MCRLangCode-shaped string (`"EN"`, `"ES"`, ...).
 *     Typed loosely as `string` here because backend has no enum guarantee.
 *   - language_name: human-readable name; not currently consumed.
 *   - hreflang: pre-formatted alternate-language key (`"x-default"` or
 *     lowercase ISO). Used verbatim as the key in `alternates.languages`.
 *   - url: bare report slug for THIS language variant — slugs may differ
 *     across languages so we cannot reuse the requesting slug.
 *   - canonical_url: full URL per the BACKEND's URL scheme — intentionally
 *     ignored (see header note above) but kept on the type for completeness
 *     so consumers can still log/inspect it.
 *   - is_current: backend's flag for which variant served the current request.
 */
export type LanguageVersion = {
  ReportId: string;
  language_code: string;
  language_name: string;
  hreflang: string;
  url: string;
  canonical_url: string;
  is_current: boolean;
};

/**
 * Convert the `language_versions[]` API field into the `alternates.languages`
 * object Next.js wants in `generateMetadata`.
 *
 * Returns `undefined` (not an empty object) when the input is empty/missing,
 * so the caller can spread the result and Next.js will omit the field
 * entirely — per user decision 2026-05-26: "skip when empty, don't emit a
 * self-reference". Google treats absence as "no translations exist", which
 * is the correct signal for legacy reports.
 *
 * URL construction:
 *   - we IGNORE `version.canonical_url` (see header note re: backend scheme
 *     mismatch) and build the URL ourselves via pathForReport()
 *   - `tab` segment: omitted by default (summary-page alternates). Pass a tab
 *     (e.g. "toc") and every per-language URL gets that segment appended, so a
 *     tab route's hreflang set points at the SAME tab in each language. The
 *     [slug] layout passes no tab (summary alternates); the [slug]/[tab] layout
 *     passes its tab so each tab page's alternates are tab-specific (added
 *     2026-06-02 per user request — keep tab hreflang in lockstep with the
 *     tab canonical).
 *   - unknown language codes (not in MCRLangCode union + not 'EN') are
 *     silently skipped — defensive in case backend ships a code we haven't
 *     wired up yet
 *
 * @param versions  the `language_versions[]` array straight off the response
 * @param baseUrl   absolute host prefix, e.g. https://www.procurementresource.com
 *                  — usually `process.env.NEXT_PUBLIC_APP_URL`
 * @param tab       optional tab segment (e.g. "toc", "pricing-details",
 *                  "request-sample") appended to every alternate URL. Omit for
 *                  summary-page alternates.
 */
export function buildHreflangAlternates(
  versions: LanguageVersion[] | undefined | null,
  baseUrl: string,
  tab?: string,
): Record<string, string> | undefined {
  if (!Array.isArray(versions) || versions.length === 0) return undefined;

  const alternates: Record<string, string> = {};
  for (const v of versions) {
    // Crash-hardening (2026-07-29): a null/non-object element in `versions`
    // (partial/malformed backend `language_versions[]`) would make
    // `v.language_code` throw inside generateMetadata → hard 500. Skip it so the
    // MCR reports hreflang set degrades gracefully. (Sibling guard lives in
    // localization/utils.ts for the PCR / price-trends builders.)
    if (!v || typeof v !== 'object') continue;
    // Backend ships codes uppercase, but be defensive.
    const upper = (v.language_code || '').toUpperCase();
    const isEn = upper === 'EN';
    // Validate non-EN codes against our known set so a stray code doesn't
    // produce a 404-bound URL. EN bypasses the check (EN isn't in the
    // non-EN set by design).
    if (!isEn && !MCR_LANG_CODES_LOWER.has(upper.toLowerCase())) continue;

    // `tab` (undefined for summary alternates) flows through to pathForReport,
    // which appends `/${tab}` only when present — so summary calls stay
    // byte-identical to before this param existed.
    const path = pathForReport(v.url, upper as MCRLangCode, tab);
    // `v.hreflang` is the source-of-truth key — backend already emits
    // "x-default" for EN and lowercase ISO for everything else. Falling
    // back to `upper.toLowerCase()` only if the field is missing, which
    // shouldn't happen with the current backend contract.
    const key = v.hreflang || upper.toLowerCase();
    alternates[key] = `${baseUrl}${path}`;
  }

  // If every entry got filtered out (e.g. backend shipped a list of all
  // unrecognized codes — unlikely but defensive), treat as empty per the
  // "skip when empty" rule.
  if (Object.keys(alternates).length === 0) return undefined;
  return alternates;
}

// ===========================================================================
// Static-words narrowing (2026-05-26)
// ---------------------------------------------------------------------------
// The /report/mrr/report-details response carries a `static_words` object
// containing UI text in the requested language (e.g. `{ request_sample:
// "Solicitar muestra", ... }`). We use the API as the SOLE source of
// truth — there is intentionally NO centralized English fallback table,
// because importing one (from static-translations.ts or a flat slice of
// it) would pull ~200 KB into the runtime on every page and defeat the
// reason we chose the API-shipped approach in the first place.
//
// English fallback strategy: each call site supplies its own hardcoded
// English string via `||`, e.g. `staticWords?.request_sample || "Request
// Sample"`. `||` (not `??`) so null, undefined, AND empty-string API
// values all fall through to the EN literal — an empty translation =
// missing translation, not "render blank." This keeps the original
// English visible in source, costs nothing at runtime, and lets
// reviewers see the actual fallback inline.
//
// REVERTED 2026-05-26 (per memory rule "never delete old code"): an
// earlier draft had `resolveStaticWords(api): StaticWords` that merged
// API values over `EN_STATIC_WORDS`. Removed because the EN slice import
// pulled the full MCR_STATIC table into the server runtime. See git blame
// + commented-out EN_STATIC_WORDS in static-translations.ts for the prior
// shape. `StaticWords` is now `Partial` to reflect that any key may be
// absent (caller must provide its own fallback).
// ===========================================================================

/**
 * Partial static-words map — the shape after narrowing the API response.
 * Every key is optional because the backend is not contractually obliged
 * to ship every MCRStaticKey, and we deliberately don't merge an English
 * fallback at this layer (see header note).
 *
 * Typed as `Readonly` so accidental mutation in client components is a
 * compile-time error.
 *
 * Call sites must supply their own English fallback:
 *   ```tsx
 *   const { staticWords } = useContext(ReportDetails) ?? {};
 *   return <>{staticWords?.request_sample || "Request Sample"}</>;
 *   ```
 */
export type StaticWords = Readonly<Partial<Record<MCRStaticKey, string>>>;

/**
 * Type-narrow an untyped API response field into the `StaticWords` shape.
 * Pure function — no merge, no copy, no value imports — so it compiles to
 * an erased pass-through after TypeScript stripping (the runtime check is
 * a single `typeof === "object"`).
 *
 * Use at the layout boundary right after the API call returns:
 *   ```ts
 *   const staticWords = asStaticWords(data.static_words);
 *   ```
 *
 * Defensive returns `undefined` (not an empty object) for missing/wrong-
 * shape input, so call sites' `staticWords?.key || fallback` pattern
 * gracefully degrades to the inline English at every call site.
 */
export function asStaticWords(raw: unknown): StaticWords | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  // We don't validate individual keys — backend is the source of truth;
  // unknown keys are simply ignored by consumers (no MCRStaticKey case
  // matches them). Cast is safe under that contract.
  return raw as StaticWords;
}
