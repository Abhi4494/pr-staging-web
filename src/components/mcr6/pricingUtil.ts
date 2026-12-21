import type { CommonPricingPlan } from "@/interfaces";

/** "USD 2,699" — returns "" for a non-finite / non-positive amount so callers can hide the whole price. */
export function usd(n: unknown): string {
  const v = Number(n);
  return Number.isFinite(v) && v > 0 ? `USD ${Math.round(v).toLocaleString("en-US")}` : "";
}

/** Cheapest plan with a real price (the design's "Basic report starts from"). */
export function lowestPlan(plans: CommonPricingPlan[] | undefined): CommonPricingPlan | null {
  const ok = (plans ?? []).filter((p) => Number.isFinite(Number(p.ClusterPrice)) && Number(p.ClusterPrice) > 0);
  if (!ok.length) return null;
  return ok.reduce((a, b) => (Number(b.ClusterPrice) < Number(a.ClusterPrice) ? b : a));
}

/*
 * NOTES (2026-12-18): usd() returns "" (not "USD 0") for anything that is not a positive finite number, so callers can do
 * `usd(x) ? show : hide`. lowestPlan() uses reduce to find the minimum ClusterPrice among plans with a real price; null when none.
 */
