/**
 * Static-word lookup for the new (v6) PCR product-detail design — same contract as src/lib/rc/tr.ts.
 * `static_words` comes from the product-detail response (language by `language_code`). Every v6 string is read as
 * `tr(words, "key", "English fallback")`: the API value when present and non-blank, otherwise the English text that was hardcoded in
 * the component — an old/partial API response or `words === undefined` degrades to English, never to an empty heading or button.
 * Keys are plain strings on purpose: the v6 design needs keys that are not in `PCRStaticKey` yet (backend adds them later).
 */
export type PcrWords = Readonly<Record<string, string | undefined>> | undefined | null;

export function tr(words: PcrWords, key: string, fallback: string): string {
  const v = (words as Record<string, unknown> | undefined | null)?.[key];
  return typeof v === "string" && v.trim() ? v : fallback;
}

/** Narrows the raw `static_words` value (anything -> PcrWords). */
export function toPcrWords(raw: unknown): PcrWords {
  return raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, string>) : undefined;
}

/**
 * Whole-sentence variant for strings that contain the product name (2026-12-23). The API now sends these with the real product name already
 * substituted (keys like `beyond_the_*_of_product_name_you`); a `[product name]` token that an older response still carries is swapped here
 * so it can never reach the screen. Blank/missing -> the English fallback (already built with the name by the caller).
 */
export function trName(words: Parameters<typeof tr>[0], key: string, fallback: string, name: string): string {
  return tr(words, key, fallback).replace(/\[\s*product\s*name\s*\]/gi, name);
}

/**
 * Month names (2026-12-24): the API sends `january`..`december` in `static_words` (translated per language). The API pre-formats display dates in
 * English even on translated pages (e.g. `ModifiedDate` = "December, 2026"), so `localizeMonths()` swaps any English month name in such a string for
 * the translated one. English pages / missing keys -> unchanged. Display-only: never feed the result into JSON-LD or Date parsing. (Same as src/lib/rc/tr.ts.)
 */
const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;
const MONTH_KEYS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"] as const;

export function localizeMonths<T extends string | null | undefined>(words: Parameters<typeof tr>[0], value: T): T {
  if (typeof value !== "string" || !value) return value;
  let out: string = value;
  EN_MONTHS.forEach((en, i) => {
    const t = tr(words, MONTH_KEYS[i], en);
    if (t !== en) out = out.replace(new RegExp(`\\b${en}\\b`, "g"), t);
  });
  return out as T;
}
