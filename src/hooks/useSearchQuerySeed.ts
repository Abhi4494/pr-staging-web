"use client";

import { useEffect, useState } from "react";

// Query-param key the websearch "View All" buttons append to listing-page
// URLs (e.g. /cost-analysis?search=steel). Shared between SearchModal (writer)
// and the listing containers (readers) via this hook so the two sides can
// never drift apart.
export const SEARCH_QUERY_PARAM = "search";

// Minimum characters for a seeded search — mirrors MIN_SEARCH_CHARS in
// websearch/SearchModal.tsx AND the SEARCH_MIN_CHARS fetch-gate inside the
// /reports + /resource-center PageContainers. Seeding below this threshold
// would trip those gates (effect returns early → no fetch → the listing's
// loader never resolves), so short hand-typed params are ignored instead.
const SEED_MIN_CHARS = 3;

/**
 * One-shot (mount-only) reader for the `?search=` query param.
 *
 * Reads `window.location.search` inside a useEffect — deliberately NOT the
 * server page's `searchParams` prop and NOT next/navigation's
 * `useSearchParams()`:
 *   - the server prop would force the listing route into dynamic rendering
 *     (TTFB regression on every visit, param or not);
 *   - `useSearchParams()` requires a <Suspense> boundary on statically
 *     generated pages (build de-opt error without one) — churn in 4 routes
 *     for zero benefit, since a mount-effect read is equivalent here.
 * Running after hydration also means zero SSR/hydration-mismatch risk and no
 * CWV impact: the listings already render behind a client-side loader, so the
 * seeded term simply changes the body of the first fetch.
 *
 * @param apply Setter invoked with the trimmed param value (only when the
 *              param exists and clears the min-chars threshold).
 * @returns `true` once a valid seed has been applied (false on plain,
 *          param-less landings — and stays false forever on those). Callers
 *          use this to trigger the one-shot scroll-to-results behaviour
 *          (2026-08-13 follow-up) ONLY on seeded landings, so normal visits
 *          never auto-scroll.
 */
export function useSearchQuerySeed(apply: (value: string) => void): boolean {
  // Flips to true only when a valid (>= SEED_MIN_CHARS) param was applied.
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    const value =
      new URLSearchParams(window.location.search)
        .get(SEARCH_QUERY_PARAM)
        ?.trim() ?? "";
    if (value.length >= SEED_MIN_CHARS) {
      apply(value);
      setSeeded(true); // batched with apply() → consumers see both together
    }
    // Mount-only by design: the param is a landing-time seed, not a live
    // binding — after landing, the user's own typing owns the search state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return seeded;
}
