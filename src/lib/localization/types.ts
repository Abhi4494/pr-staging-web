/**
 * Shared localization types for language-aware pages.
 *
 * Keep this module lightweight and dependency-free so it can be imported
 * safely by route-specific wrappers and build-time config code.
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

export type StaticWords<T extends string> = Readonly<Partial<Record<T, string>>>;
