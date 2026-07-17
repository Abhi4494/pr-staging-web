// ═══════════════════════════════════════════════════════════════════════════
// ACTIVE HISTORICAL-VISIBILITY STRATEGY — ONE-LINE SWITCH (2026-07-17)
// ═══════════════════════════════════════════════════════════════════════════
// Controls how many Historical cards show BEFORE the "Show More" toggle on the
// price-trend product page. Uncomment EXACTLY ONE export line below.
//
// This barrel is the ONLY switch point. Because each strategy is its own
// module, the bundler only pulls in the one that is actually re-exported here —
// the other two (and any date helpers they alone import) are tree-shaken to
// ZERO bytes. So switching strategies costs one line AND ships no unused JS.
//
//   firstN         → newest N cards (N in firstN.ts). No date logic shipped.
//   rollingWindow  → last M months from server "now" (M in rollingWindow.ts).
//   calendarYear   → newest calendar year present in the data.

export { getInitialVisibleCount } from "./firstN"; // ← ACTIVE: newest 4 cards
// export { getInitialVisibleCount } from "./rollingWindow"; // last 12 months
// export { getInitialVisibleCount } from "./calendarYear"; // newest calendar year
