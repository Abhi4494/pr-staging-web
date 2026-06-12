/**
 * Price-Trend-product localized-route helpers.
 *
 * This wrapper lives on top of the shared localization utilities (the same
 * base helpers PCR + MCR sit on) so route-specific path composition and type
 * shapes stay isolated. Mirrors src/lib/pcr/lang.ts 1:1 — only the route
 * segment ("resource-center") and the type parameters differ.
 *
 * NOTE (2026-06-09 — infra-only setup): the localized price-trend-product API
 * is not live yet. These helpers compile and route URLs resolve, but no
 * translated content flows until the backend ships `static_words` +
 * `language_versions` on `product/price-trend`.
 *
 * Public-facing localized URL:  /{lang}/resource-center/{slug}
 * (the PT product detail lives under /resource-center/{slug}, where {slug}
 * carries the "-price-trends" suffix — same slug shape as the EN route).
 */
import type {
  PriceTrendsLangCode,
  PriceTrendsStaticKey,
} from "./static-translations";
import {
  buildHreflangAlternates as buildHreflangAlternatesBase,
  createLowercaseLangSet,
  normalizeLangCode as normalizeLangCodeBase,
  buildLangRegexSource,
  asStaticWords as asStaticWordsBase,
} from "@/lib/localization/utils";
import type {
  LanguageVersion,
  StaticWords as GenericStaticWords,
} from "@/lib/localization/types";

// Accepted non-EN language codes. IDENTICAL to MCR + PCR — kept as its own
// const (not re-exported from pcr/lang.ts) so the PT feature owns its list and
// can diverge later without touching PCR. EN is intentionally excluded so the
// rewrite regex never shadows the un-prefixed English tree.
export const PRICE_TRENDS_NON_EN_LANG_CODES: readonly PriceTrendsLangCode[] = [
  "AR",
  "BG",
  "CS",
  "DA",
  "DE",
  "EL",
  "ES",
  "ET",
  "FI",
  "FR",
  "HE",
  "HU",
  "ID",
  "IT",
  "JA",
  "KO",
  "LT",
  "LV",
  "NB",
  "NL",
  "PL",
  "RO",
  "RU",
  "SK",
  "SL",
  "SV",
  "TH",
  "TR",
  "UK",
  "VI",
  "MS",
  "ZH",
  "ZH-HANS",
] as const;

export const PRICE_TRENDS_LANG_CODES_LOWER: ReadonlySet<string> =
  createLowercaseLangSet(PRICE_TRENDS_NON_EN_LANG_CODES);

// Regex alternation source (lowercase, longest-first so "zh-hans" wins over
// "zh"). NOTE: next.config.ts does NOT import this — it reuses
// MCR_LANG_REGEX_SOURCE because (a) the lists are identical and (b) the config
// transpiler can't resolve the `@/` alias chain this module pulls in. Kept here
// for any in-app (non-config) consumer that needs the PT-specific source.
export const PRICE_TRENDS_LANG_REGEX_SOURCE: string = buildLangRegexSource(
  PRICE_TRENDS_NON_EN_LANG_CODES,
);

export function normalizeLangCode(urlSeg: string): PriceTrendsLangCode | null {
  const upper = normalizeLangCodeBase(urlSeg, PRICE_TRENDS_LANG_CODES_LOWER);
  return upper ? (upper as PriceTrendsLangCode) : null;
}

// The PT-product page route REQUIRES the "-price-trends" suffix on its slug —
// every detail page gates on `containsString(slug, "-price-trends")` (see
// resource-center/[slug]/page.tsx + the localized variant). The route param
// therefore always carries the suffix. BUT the API's `language_versions[].url`
// hands us the BARE product url (e.g. "coal", not "coal-price-trends"), so
// hreflang alternates built from `version.url` were emitting truncated URLs
// like /resource-center/coal — a 404 / wrong-page hreflang (bug found
// 2026-06-12 on /resource-center/coal-price-trends).
//
// We normalize here, in the single PT URL builder, so the fix is contained to
// price-trends and never touches the MCR / PCR / cost-analysis pathFor*
// builders (separate functions). The append is IDEMPOTENT: callers that already
// pass a route slug WITH the suffix (localized canonical + pageUrl) are
// unaffected; only the suffix-less `version.url` path gets the suffix added.
const PT_SLUG_SUFFIX = "-price-trends";
function ensurePriceTrendsSlug(slug: string): string {
  // Mirror the route gate's matcher (`containsString` === String.includes) so
  // the suffix-presence test stays in lockstep with what the page validates.
  //
  // Null-safety (2026-06-12): once the backend starts publishing translations,
  // `language_versions[].url` could arrive null/undefined for a malformed entry.
  // A bare `slug.includes(...)` would then throw inside generateMetadata and
  // 500 the page, so we coalesce to "" first. Unreachable on prod today (the
  // live API returns no language_versions for this route yet) — defensive only.
  // ORIGINAL (pre-null-guard): `return slug.includes(PT_SLUG_SUFFIX) ? slug : \`${slug}${PT_SLUG_SUFFIX}\`;`
  // `||` (not `??`) to match the codebase-wide `value || "fallback"` idiom;
  // identical behavior here since the only extra falsy a string can be is ""
  // and "" || "" === "".
  const safe = slug || "";
  return safe.includes(PT_SLUG_SUFFIX) ? safe : `${safe}${PT_SLUG_SUFFIX}`;
}

// Single source of truth for PT-product URLs (canonical, hreflang, nav). EN
// stays un-prefixed at /resource-center/{slug}; every other language gets the
// /{lang}/ prefix. `tab` is accepted for symmetry with the PCR/MCR builders
// (e.g. a future "request-sample" sub-route) but is omitted today.
export function pathForPriceTrendProduct(
  slug: string,
  lang: PriceTrendsLangCode = "EN",
  tab?: string,
): string {
  // Guarantee the route's required "-price-trends" suffix regardless of whether
  // the slug came from the route param (already suffixed) or `version.url`
  // (bare). See ensurePriceTrendsSlug note above.
  const safeSlug = ensurePriceTrendsSlug(slug);
  const tabPart = tab ? `/${tab}` : "";
  // ORIGINAL (pre-2026-06-12 — used the raw, un-normalized slug; preserved per
  // repo rule "never delete old code"):
  //   if (lang === "EN") return `/resource-center/${slug}${tabPart}`;
  //   return `/${lang.toLowerCase()}/resource-center/${slug}${tabPart}`;
  if (lang === "EN") return `/resource-center/${safeSlug}${tabPart}`;
  return `/${lang.toLowerCase()}/resource-center/${safeSlug}${tabPart}`;
}

export function buildHreflangAlternates(
  versions: LanguageVersion[] | undefined | null,
  baseUrl: string,
  tab?: string,
): Record<string, string> | undefined {
  return buildHreflangAlternatesBase<PriceTrendsLangCode>(
    versions,
    baseUrl,
    pathForPriceTrendProduct,
    PRICE_TRENDS_LANG_CODES_LOWER,
    tab,
  );
}

export function asStaticWords(
  raw: unknown,
): GenericStaticWords<PriceTrendsStaticKey> | undefined {
  return asStaticWordsBase<PriceTrendsStaticKey>(raw);
}

export type PriceTrendsStaticWords = GenericStaticWords<PriceTrendsStaticKey>;
