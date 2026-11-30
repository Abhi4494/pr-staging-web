// ───────────────────────────────────────────────────────────────────────────
// Shared period-parsing helpers for the DATE-BASED historical-visibility
// strategies (2026-07-17).
// ───────────────────────────────────────────────────────────────────────────
// ONLY `rollingWindow.ts` and `calendarYear.ts` import from here. `firstN.ts`
// does NOT — so when first-n is the active strategy (see ./index.ts) this module
// is never in the bundle graph and tree-shakes to zero bytes. That is the whole
// point of the module split: no unused JS ships for the inactive strategies.

// Parse the trailing 4-digit year out of a Historical card's `sub_title`
// ("Q3 2025" → 2025, "Q1-Q3 2021" → 2021, "2020" → 2020). Returns null if none.
// The trailing match is the period's year in every format the API emits.
export function parsePeriodYear(
  subTitle: string | undefined | null,
): number | null {
  if (!subTitle) return null;
  const matches = subTitle.match(/\d{4}/g);
  if (!matches || matches.length === 0) return null;
  return Number(matches[matches.length - 1]);
}

// Map a `sub_title` to the epoch-ms of the LAST instant of its period, so a
// rolling-window cutoff can be tested for overlap. Quarter → end of that
// quarter; half → end of that half; range (e.g. "Q1-Q3 2021") → end of the
// LATEST quarter it names; bare year → 31 Dec. Returns null if unparseable
// (callers treat null as "keep visible" — never hide real content on a miss).
export function parsePeriodEnd(
  subTitle: string | undefined | null,
): number | null {
  const year = parsePeriodYear(subTitle);
  if (year === null || !subTitle) return null;

  // 0-indexed end month of the period (default: December for a bare year).
  let endMonth = 11;

  // Highest quarter named wins the END boundary ("Q1-Q3" → Q3 → Sep).
  const quarterMatches = subTitle.match(/Q\s*([1-4])/gi);
  if (quarterMatches && quarterMatches.length > 0) {
    const highestQuarter = Math.max(
      ...quarterMatches.map((q) => Number(q.replace(/[^1-4]/g, ""))),
    );
    endMonth = highestQuarter * 3 - 1; // Q1→2(Mar) Q2→5(Jun) Q3→8(Sep) Q4→11(Dec)
  } else {
    // No quarter → look for a half. H2 → Dec, H1 → Jun.
    const halfMatch = subTitle.match(/H\s*([12])/i);
    if (halfMatch) endMonth = Number(halfMatch[1]) === 2 ? 11 : 5;
  }

  // Last day of `endMonth` at end-of-day (inclusive of the whole period).
  return new Date(year, endMonth + 1, 0, 23, 59, 59, 999).getTime();
}
