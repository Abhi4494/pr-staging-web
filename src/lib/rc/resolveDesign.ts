/**
 * Decides which design /resource-center/[slug] renders (see dummy/docs/RC_DESIGN_SWITCH.md).
 *
 * 2026-11-27: driven by the API parameter `is_ui_b` on the product-detail payload (number): 1 -> new (v6) design, 0 -> old design.
 * Anything else (missing, null, "", unexpected value) -> old design, so a payload without the field can never switch a page by accident.
 * String/boolean forms ("1", "0", true, false) are tolerated in case the backend serialises it differently.
 *
 * Pure + sync: no headers()/cookies() so ISR is untouched.
 */
export type RcDesign = "new" | "legacy";

/**
 * KILL SWITCH. Set RC_FORCE_LEGACY_DESIGN=1 in the server env (or flip this const) to force the old design everywhere.
 * Env is read at render time, so it applies on the next ISR regeneration (<= revalidate seconds).
 */
const FORCE_LEGACY = false;

/** `is_ui_b` -> true only for 1 / "1" / true. */
export function isUiB(value: unknown): boolean {
  return value === 1 || value === "1" || value === true;
}

export function resolveDesign(data: unknown): RcDesign {
  if (FORCE_LEGACY || process.env.RC_FORCE_LEGACY_DESIGN === "1") return "legacy";
  if (!data || typeof data !== "object") return "legacy";
  return isUiB((data as Record<string, unknown>).is_ui_b) ? "new" : "legacy";
}

/*
 * OLD (2026-11-27 until the API parameter existed; kept for reference per repo rule — removed on user request once `is_ui_b` shipped):
 * new design <=> price_drivers_data AND price_impact_data both had real content (tags / &nbsp; / whitespace stripped; img/iframe/video/table/svg count as content).
 *
 *   export function hasCmsContent(html: unknown): boolean {
 *     if (typeof html !== "string" || !html) return false;
 *     if (/<(img|iframe|video|table|svg)\b/i.test(html)) return true;
 *     const text = html.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;| /gi, " ").replace(/\s+/g, " ").trim();
 *     return text.length > 0;
 *   }
 *   // in resolveDesign():
 *   return hasCmsContent(d.price_drivers_data) && hasCmsContent(d.price_impact_data) ? "new" : "legacy";
 */
