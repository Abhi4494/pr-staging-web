/**
 * PCR localized-route helpers.
 *
 * This wrapper lives on top of the shared localization utilities so route-
 * specific path composition and type shapes can remain isolated.
 */
import type { PCRLangCode, PCRStaticKey } from "./static-translations";
import {
  buildHreflangAlternates as buildHreflangAlternatesBase,
  createLowercaseLangSet,
  normalizeLangCode as normalizeLangCodeBase,
  buildLangRegexSource,
  asStaticWords as asStaticWordsBase,
} from "@/lib/localization/utils";
import type { LanguageVersion, StaticWords as GenericStaticWords } from "@/lib/localization/types";

export const PCR_NON_EN_LANG_CODES: readonly PCRLangCode[] = [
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

export const PCR_LANG_CODES_LOWER: ReadonlySet<string> = createLowercaseLangSet(
  PCR_NON_EN_LANG_CODES,
);

export const PCR_LANG_REGEX_SOURCE: string = buildLangRegexSource(PCR_NON_EN_LANG_CODES);

export function normalizeLangCode(urlSeg: string): PCRLangCode | null {
  const upper = normalizeLangCodeBase(urlSeg, PCR_LANG_CODES_LOWER);
  return upper ? (upper as PCRLangCode) : null;
}

export function pathForCostAnalysis(
  slug: string,
  lang: PCRLangCode = "EN",
  tab?: string,
): string {
  const tabPart = tab ? `/${tab}` : "";
  if (lang === "EN") return `/cost-analysis/${slug}${tabPart}`;
  return `/${lang.toLowerCase()}/cost-analysis/${slug}${tabPart}`;
}

export function buildHreflangAlternates(
  versions: LanguageVersion[] | undefined | null,
  baseUrl: string,
  tab?: string,
): Record<string, string> | undefined {
  return buildHreflangAlternatesBase<PCRLangCode>(
    versions,
    baseUrl,
    pathForCostAnalysis,
    PCR_LANG_CODES_LOWER,
    tab,
  );
}

// PCR PRODUCT path builder (2026-06-10 — lang-conversion wired live). The PCR
// *product* detail lives at /production-cost-report-store/{slug} — a DIFFERENT
// route from the cost-analysis *report* above, but it shares the PCR language
// list, so it reuses this module rather than spawning a parallel one. `tab`
// covers the existing /production-cost-report-store/{slug}/request-sample
// sub-route. EN stays un-prefixed; non-EN gets the /{lang}/ prefix.
export function pathForProductionCostReport(
  slug: string,
  lang: PCRLangCode = "EN",
  tab?: string,
): string {
  const tabPart = tab ? `/${tab}` : "";
  if (lang === "EN") return `/production-cost-report-store/${slug}${tabPart}`;
  return `/${lang.toLowerCase()}/production-cost-report-store/${slug}${tabPart}`;
}

// Hreflang builder for the PCR PRODUCT route — same base helper as the
// cost-analysis variant above, but threads `pathForProductionCostReport` so the
// alternates point at /{lang}/production-cost-report-store/{slug}.
export function buildProductHreflangAlternates(
  versions: LanguageVersion[] | undefined | null,
  baseUrl: string,
  tab?: string,
): Record<string, string> | undefined {
  return buildHreflangAlternatesBase<PCRLangCode>(
    versions,
    baseUrl,
    pathForProductionCostReport,
    PCR_LANG_CODES_LOWER,
    tab,
  );
}

export function asStaticWords(raw: unknown): GenericStaticWords<PCRStaticKey> | undefined {
  return asStaticWordsBase<PCRStaticKey>(raw);
}

export type PCRStaticWords = GenericStaticWords<PCRStaticKey>;
