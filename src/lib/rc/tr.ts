/**
 * Static-word lookup for the v6 (is_ui_b = 1) resource-center design — 2026-12-01.
 *
 * `static_words` comes from `product/price-trend` (language chosen by `language_code`). Every v6 string is read as
 * `tr(words, "key", "English fallback")`: the API value when present and non-blank, otherwise the English string that
 * was hardcoded in the component. So an old/partial API response, a missing language, or `words === undefined`
 * degrades to English — never to an empty heading or button.
 *
 * Key list + decisions: dummy/docs/RC_V6_STATIC_WORDS_PREP_2026-11-30.md.
 */
import type { PriceTrendsStaticKey } from "@/lib/price-trends/static-translations";

export type RcWords = Partial<Record<PriceTrendsStaticKey, string>> | Record<string, string> | undefined | null;

/** Normalises the raw `static_words` API value (anything -> RcWords). */
export function toRcWords(raw: unknown): RcWords {
  return raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, string>) : undefined;
}

export function tr(words: RcWords, key: PriceTrendsStaticKey, fallback: string): string {
  const v = (words as Record<string, unknown> | undefined | null)?.[key];
  return typeof v === "string" && v.trim() ? v : fallback;
}

/**
 * Sentence with the product name in the middle: `before` + name + `after`, the two text parts sent as separate keys.
 * If the BEFORE key is present the API owns the whole sentence, so a blank AFTER is legitimate (e.g. ES "…precios de" + name + "")
 * and must NOT fall back to English; if BEFORE is missing/blank both parts fall back to the English fallbacks.
 */
export function trAround(words: RcWords, beforeKey: PriceTrendsStaticKey, afterKey: PriceTrendsStaticKey, name: string, fbBefore: string, fbAfter: string): string {
  const w = words as Record<string, unknown> | undefined | null;
  const b = w?.[beforeKey];
  const fromApi = typeof b === "string" && b.trim() !== "";
  const before = fromApi ? (b as string) : fbBefore;
  const a = w?.[afterKey];
  const after = fromApi ? (typeof a === "string" ? a : "") : fbAfter;
  return [before, name, after].map((x) => x.trim()).filter(Boolean).join(" ");
}

/**
 * Month names (2026-12-03): the API sends `january`..`december` in `static_words` (translated per language; English = the English names).
 * `monthName(words, 0..11)` -> API value, else the English name. Locally saved copy of the months per language: dummy/api-samples/2026-12-03/months_by_lang.json.
 */
export const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;
const MONTH_KEYS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"] as const;

export function monthName(words: RcWords, monthIndex: number): string {
  const i = ((monthIndex % 12) + 12) % 12;
  return tr(words, MONTH_KEYS[i], EN_MONTHS[i]);
}

/** Short English abbreviation for English pages (API only has long names); translated pages get the translated long name. */
export function monthShort(words: RcWords, monthIndex: number): string {
  const i = ((monthIndex % 12) + 12) % 12;
  const long = monthName(words, i);
  return long === EN_MONTHS[i] ? EN_MONTHS[i].slice(0, 3) : long;
}

/**
 * The API pre-formats display dates in English even for translated pages (e.g. ES `ModifiedDate` = "December, 2026").
 * Swaps any English month name in such a string for the translated one from `static_words`. English pages / missing keys -> unchanged.
 * Display-only: never feed the result into JSON-LD or Date parsing.
 */
export function localizeMonths<T extends string | null | undefined>(words: RcWords, value: T): T {
  if (typeof value !== "string" || !value) return value;
  let out: string = value;
  EN_MONTHS.forEach((en, i) => {
    const t = monthName(words, i);
    if (t !== en) out = out.replace(new RegExp(`\\b${en}\\b`, "g"), t);
  });
  return out as T;
}
