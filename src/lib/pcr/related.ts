/**
 * "Explore Other Production Cost Reports" (PCR v6 product page) — 4 RANDOM other PCR products of the SAME category, same idea as RC's Related Commodities
 * (src/components/rc6/dynamic/Rc6DPage.tsx). 2026-12-22 (user spec): same CATEGORY only (like RC), then 4 random.
 * Server-only + fail-soft ([] on any error, so the section just hides). The pick is re-rolled on each ISR regeneration, not per visitor.
 * English pages only: the localized trees do not render this section (user spec), so they never call this.
 */
import { fetchPostProducts } from "@/lib/common/api";
import type { Pcr6Related } from "@/components/pcr6/types";

export async function fetchPcrRelated(currentProductId: string, categoryId: unknown, count = 4): Promise<Pcr6Related[]> {
  const catId = Number(categoryId ?? 0);
  if (!catId) return []; // no category -> section hides (same rule as RC Related Commodities)
  try {
    const resp = await fetchPostProducts({ page: 1, limit: 100 }, { product_type: "PCR", category_id: catId, search_text: "" });
    const list = resp?.statusCode === 200 && Array.isArray(resp.data) ? (resp.data as Array<Record<string, unknown>>) : [];
    const pool: Pcr6Related[] = list
      .filter((p) => p?.Url && p?.Name && String(p.ProductID) !== String(currentProductId) && (p.CategoryID == null || Number(p.CategoryID) === catId))
      .map((p) => ({ id: String(p.ProductID), name: String(p.Name), url: String(p.Url) }));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count);
  } catch {
    return [];
  }
}
