// ───────────────────────────────────────────────────────────────────────────
// STRATEGY: calendar-year — show only cards belonging to the newest calendar
// year present (e.g. all 2026 cards). (2026-07-17)
// ───────────────────────────────────────────────────────────────────────────
// Imports only `parsePeriodYear` from ./parsePeriod. `nowTs` is unused (the
// "newest year" comes from the data itself, not today's date).
import { parsePeriodYear } from "./parsePeriod";

export function getInitialVisibleCount(
  items: Record<string, string>[],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for the uniform strategy signature; calendar-year ignores today's date
  nowTs?: number | null,
): number {
  if (!items || items.length === 0) return 0;

  // Newest year = year of item 0 (API is latest-first); fall back to the max
  // year across all items if item 0 is unparseable.
  const latestYear =
    parsePeriodYear(items[0]?.sub_title) ??
    Math.max(...items.map((i) => parsePeriodYear(i?.sub_title) ?? -Infinity));

  // Latest-first → count the leading run of same-year cards, stop at the first
  // older year.
  let count = 0;
  for (const item of items) {
    if (parsePeriodYear(item?.sub_title) !== latestYear) break;
    count += 1;
  }

  // Clamp: at least 1, at most the whole list.
  return Math.min(items.length, Math.max(1, count));
}
