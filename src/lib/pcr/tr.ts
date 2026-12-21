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
