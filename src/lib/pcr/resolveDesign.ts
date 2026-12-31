/**
 * Decides which design /production-cost-report-store/[slug] (+ /request-sample) renders — same pattern as src/lib/mcr/resolveDesign.ts
 * and src/lib/rc/resolveDesign.ts.
 *
 * Order of precedence (first match wins):
 *   1. KILL SWITCH   — PCR_FORCE_LEGACY_DESIGN=1 (env) or FORCE_LEGACY below -> "legacy" everywhere, no matter what the API says.
 *   2. API           — `is_pcr_ui_b` (PCR-specific name; MCR/RC use `is_ui_b`) on the product-detail payload: 1 / "1" / true -> "new". Anything else (missing, null, 0, "") falls through to 3.
 *   3. ENV FALLBACK  — used until the backend ships `is_ui_b`:
 *                        PCR_NEW_DESIGN_SLUGS=slug-a,slug-b   -> only those product slugs get the new design
 *                        PCR_NEW_DESIGN_SLUGS=*               -> every product gets the new design
 *   4. otherwise     -> "legacy".  (Off by default: the old design is the default for every product.)
 *
 * Pure + sync (reads process.env only): no headers()/cookies(), so ISR is untouched. Env is read at render time, so a change applies on the
 * next ISR regeneration (<= `revalidate` seconds, 86400 on this route — use the revalidate tool for an immediate flip).
 * Scope: the PCR PRODUCT page only. The PCR report page (/cost-analysis/[slug]) is NOT switched by this file.
 */
export type PcrDesign = "new" | "legacy";

/** Code-level kill switch (flip to true + deploy if env access is not possible). */
const FORCE_LEGACY = false;

/** `is_ui_b` -> true only for 1 / "1" / true. */
export function isUiB(value: unknown): boolean {
  return value === 1 || value === "1" || value === true;
}

function envSlugRule(slug: string): boolean {
  const raw = (process.env.PCR_NEW_DESIGN_SLUGS || "").trim();
  if (!raw) return false;
  if (raw === "*") return true;
  const wanted = slug.trim().toLowerCase();
  return raw.split(",").some((s) => s.trim().toLowerCase() === wanted);
}

export function resolvePcrDesign(data: unknown, slug: string): PcrDesign {
  if (FORCE_LEGACY || process.env.PCR_FORCE_LEGACY_DESIGN === "1") return "legacy";
  if (data && typeof data === "object" && isUiB((data as Record<string, unknown>).is_pcr_ui_b)) return "new";
  return envSlugRule(slug) ? "new" : "legacy";
}
