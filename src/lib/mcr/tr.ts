/**
 * Static-word lookup for the new (v6) MCR report-detail design — same contract as src/lib/rc/tr.ts.
 * `static_words` comes from the report-details response (language by `language_code`). Every v6 string is read as
 * `tr(words, "key", "English fallback")`: the API value when present and non-blank, otherwise the English text that was hardcoded in
 * the component — an old/partial API response or `words === undefined` degrades to English, never to an empty heading or button.
 * Keys are plain strings on purpose: the v6 design needs keys that are not in `MCRStaticKey` yet (backend adds them later).
 */
export type McrWords = Readonly<Record<string, string | undefined>> | undefined | null;

export function tr(words: McrWords, key: string, fallback: string): string {
  const v = (words as Record<string, unknown> | undefined | null)?.[key];
  return typeof v === "string" && v.trim() ? v : fallback;
}

/** Narrows the raw `static_words` value (anything -> McrWords). */
export function toMcrWords(raw: unknown): McrWords {
  return raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, string>) : undefined;
}
