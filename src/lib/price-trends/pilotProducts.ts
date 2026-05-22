// ============================================================================
// Price-Trend clean-route PILOT allowlist (single source of truth)
// ----------------------------------------------------------------------------
// The clean-room /price-trends/[slug] route is limited to a small pilot set of
// products for now. This list lives in ONE place so the three consumers can
// never drift out of sync:
//   • the route guard          — src/app/(site)/(public)/price-trends/[slug]/page.tsx
//   • the price-trend center    — components/.../price-trend-center/PriceTrendList.tsx
//   • the coverage listing      — components/.../price-trend-coverage/ProductList.tsx
// If a listing linked to a slug the route would 404, that's the exact bug this
// shared module prevents.
//
// Public URL shape (decided 2026-05-22): the pilot KEEPS the legacy
// "-price-trends" suffix to avoid confusion with the resource-center URLs, i.e.
//   /price-trends/<slug>-price-trends
// Slugs below are the BARE form (no leading slash, no suffix); `normalize`
// tolerates either shape so callers can pass the route's `productSlug`, a
// listing's `link` ("/<slug>"), or a fully-suffixed slug interchangeably.
// ============================================================================

export const PRICE_TREND_PILOT_SLUGS = [
  "milk-chocolate-nsa-coating",
  "milk-chocolate-unflavored-compound",
] as const;

// Strip a leading slash (listing `link` carries one) and a trailing
// "-price-trends" suffix, then lower-case, so every caller's slug shape maps to
// the bare form stored above.
const normalize = (slug: string): string =>
  slug
    .replace(/^\/+/, "")
    .replace(/-price-trends$/i, "")
    .toLowerCase();

export const isPriceTrendPilotSlug = (slug: string): boolean =>
  (PRICE_TREND_PILOT_SLUGS as readonly string[]).includes(normalize(slug));
