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

// Single source of truth for PT-product URLs (canonical, hreflang, nav). EN
// stays un-prefixed at /resource-center/{slug}; every other language gets the
// /{lang}/ prefix. `tab` is accepted for symmetry with the PCR/MCR builders
// (e.g. a future "request-sample" sub-route) but is omitted today.
export function pathForPriceTrendProduct(
  slug: string,
  lang: PriceTrendsLangCode = "EN",
  tab?: string,
): string {
  const tabPart = tab ? `/${tab}` : "";
  if (lang === "EN") return `/resource-center/${slug}${tabPart}`;
  return `/${lang.toLowerCase()}/resource-center/${slug}${tabPart}`;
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
