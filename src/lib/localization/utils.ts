/**
 * Generic localization helpers for URL routing, hreflang alternates, and
 * typed API response narrowing.
 */
import type { LanguageVersion, StaticWords } from "./types";

export function createLowercaseLangSet(codes: readonly string[]) {
  return new Set(codes.map((code) => code.toLowerCase()));
}

export function buildLangRegexSource(codes: readonly string[]) {
  return Array.from(new Set(codes.map((code) => code.toLowerCase())))
    .sort((a, b) => b.length - a.length)
    .join("|");
}

export function normalizeLangCode(
  urlSeg: string,
  validLangCodesLower: ReadonlySet<string>,
): string | null {
  if (!urlSeg) return null;
  const lower = urlSeg.toLowerCase();
  if (!validLangCodesLower.has(lower)) return null;
  return lower.toUpperCase();
}

export function buildHreflangAlternates<T extends string>(
  versions: LanguageVersion[] | undefined | null,
  baseUrl: string,
  pathBuilder: (slug: string, langCode: T, tab?: string) => string,
  validLangCodesLower: ReadonlySet<string>,
  tab?: string,
): Record<string, string> | undefined {
  if (!Array.isArray(versions) || versions.length === 0) return undefined;

  const alternates: Record<string, string> = {};
  for (const version of versions) {
    // Crash-hardening (2026-07-29): a null/non-object element in the
    // `language_versions[]` payload (partial/malformed backend data) would make
    // `version.language_code` throw inside generateMetadata → hard 500 before
    // the page can render its own notFound(). Skip any such element so hreflang
    // generation degrades gracefully (that alternate is simply omitted).
    if (!version || typeof version !== "object") continue;
    const upper = (version.language_code || "").toUpperCase();
    const isEn = upper === "EN";
    if (!isEn && !validLangCodesLower.has(upper.toLowerCase())) continue;

    const path = pathBuilder(version.url, upper as T, tab);
    const key = version.hreflang || upper.toLowerCase();
    alternates[key] = `${baseUrl}${path}`;
  }

  return Object.keys(alternates).length > 0 ? alternates : undefined;
}

export function asStaticWords<T extends string>(
  raw: unknown,
): StaticWords<T> | undefined {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return raw as StaticWords<T>;
  }
  return undefined;
}
