/**
 * Decides which design /reports/[slug] (+ /toc, /pricing-details, /request-sample) renders — same pattern as src/lib/rc/resolveDesign.ts.
 *
 * Order of precedence (first match wins):
 *   1. KILL SWITCH   — MCR_FORCE_LEGACY_DESIGN=1 (env) or FORCE_LEGACY below -> "legacy" everywhere, no matter what the API says.
 *   2. API           — `is_ui_b` on the report-details payload: 1 / "1" / true -> "new". Anything else (missing, null, 0, "") falls through to 3.
 *   3. ENV FALLBACK  — used until the backend ships `is_ui_b` (2026-12-17, user decision):
 *                        MCR_NEW_DESIGN_SLUGS=slug-a,slug-b   -> only those report slugs get the new design
 *                        MCR_NEW_DESIGN_SLUGS=*               -> every report gets the new design
 *   4. otherwise     -> "legacy".
 *
 * Pure + sync (reads process.env only): no headers()/cookies(), so ISR is untouched. Env is read at render time, so a change applies on the
 * next ISR regeneration (<= `revalidate` seconds, 86400 on this route — use the revalidate tool for an immediate flip).
 */
export type McrDesign = "new" | "legacy";

/** Code-level kill switch (flip to true + deploy if env access is not possible). */
const FORCE_LEGACY = false;

/** `is_ui_b` -> true only for 1 / "1" / true. */
export function isUiB(value: unknown): boolean {
  return value === 1 || value === "1" || value === true;
}

function envSlugRule(slug: string): boolean {
  const raw = (process.env.MCR_NEW_DESIGN_SLUGS || "").trim();
  if (!raw) return false;
  if (raw === "*") return true;
  const wanted = slug.trim().toLowerCase();
  return raw.split(",").some((s) => s.trim().toLowerCase() === wanted);
}

export function resolveMcrDesign(data: unknown, slug: string): McrDesign {
  if (FORCE_LEGACY || process.env.MCR_FORCE_LEGACY_DESIGN === "1") return "legacy";
  if (data && typeof data === "object" && isUiB((data as Record<string, unknown>).is_ui_b)) return "new";
  return envSlugRule(slug) ? "new" : "legacy";
}
