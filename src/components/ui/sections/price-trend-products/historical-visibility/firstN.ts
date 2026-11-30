// ───────────────────────────────────────────────────────────────────────────
// STRATEGY: first-N — show the newest `COUNT` cards, ignoring dates. (2026-07-17)
// ───────────────────────────────────────────────────────────────────────────
// No date parsing → does NOT import ./parsePeriod, so when this is the active
// strategy (see ./index.ts) nothing beyond this ~10-line function ships. This
// is the CURRENTLY ACTIVE strategy.
//
// Tune the default card count here (this is the one-value knob for this mode).
const COUNT = 4;

// Signature is identical across all three strategy modules so the consumer
// (HistoricalPriceTrend) is agnostic. `nowTs` is unused here (dates ignored);
// the leading underscore keeps it out of no-unused-parameters.
export function getInitialVisibleCount(
  items: Record<string, string>[],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for the uniform strategy signature; first-n ignores dates
  nowTs?: number | null,
): number {
  if (!items || items.length === 0) return 0;
  // Clamp: at least 1 (item 0 stays open + SSR'd for SEO; never an empty
  // shell), at most the whole list.
  return Math.min(items.length, Math.max(1, COUNT));
}
