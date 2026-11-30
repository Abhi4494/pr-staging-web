// ───────────────────────────────────────────────────────────────────────────
// STRATEGY: rolling-window — show every card whose period reaches into the last
// `MONTHS` months from "today" (server-provided nowTs). (2026-07-17)
// ───────────────────────────────────────────────────────────────────────────
// A quarter/half that the cutoff date falls INSIDE is included (overlap =
// shown, not hidden). Imports ./parsePeriod, so activating this strategy pulls
// the date helpers into the bundle (and only then).
//
// Tune the window length here.
import { parsePeriodEnd } from "./parsePeriod";

const MONTHS = 12;

export function getInitialVisibleCount(
  items: Record<string, string>[],
  nowTs?: number | null,
): number {
  if (!items || items.length === 0) return 0;

  // Without a valid server timestamp we can't place the window → fail OPEN
  // (show everything) rather than hide content behind a wrong cutoff.
  if (typeof nowTs !== "number" || !Number.isFinite(nowTs)) {
    return items.length;
  }

  const cutoff = new Date(nowTs);
  cutoff.setMonth(cutoff.getMonth() - MONTHS);
  const cutoffTs = cutoff.getTime();

  // API guarantees latest-first order → count a clean leading prefix and stop
  // at the first card whose period ends before the cutoff. null (unparseable)
  // is treated as "keep" so a parse miss never prematurely cuts the list.
  let count = 0;
  for (const item of items) {
    const end = parsePeriodEnd(item?.sub_title);
    if (end !== null && end < cutoffTs) break;
    count += 1;
  }

  // Clamp: at least 1, at most the whole list.
  return Math.min(items.length, Math.max(1, count));
}
