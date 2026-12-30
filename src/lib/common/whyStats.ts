import { fetchCounterValuesCached } from "@/lib/common/api.cached";
import { roundStat } from "@/components/rc6/dynamic/Rc6DWhyProcurementResource";

export type WhyStats = { priceTrends: string; costReports: string; plantReports: string };

/** "Why Procurement Resource" counters for the v6 MCR/PCR pages: backend master/setting, floored to the hundred + "+".
 *  Same source + rounding as Rc6DPage; any failure/missing value falls back to the design's static numbers. */
export async function fetchWhyStats(): Promise<WhyStats> {
  const counters = await fetchCounterValuesCached().catch(() => null);
  const cd = (counters?.data ?? {}) as Record<string, unknown>;
  return {
    priceTrends: roundStat(cd.total_pt_product, "1000+"),
    costReports: roundStat(cd.total_pcr_reports, "2000+"),
    plantReports: roundStat(cd.total_mrr_reports, "3000+"),
  };
}
