import { cache } from "react";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";

/**
 * ONE product-detail fetch per slug per render pass, shared by BOTH resource-center designs
 * (old page body, v6 Rc6DPage, generateMetadata). Before 2026-11-27 each had its own `cache()` wrapper,
 * which would have hit the API twice per request once the design switch existed.
 * See dummy/docs/RC_DESIGN_SWITCH.md.
 */
// 2026-12-01: optional langCode (localized /{lang}/resource-center/[slug]); undefined = EN, body byte-identical to before.
// Old: export const getRcDetail = cache(async (slug: string) => fetchPostServerPriceTrendsProductDetail({ url: slug }));
export const getRcDetail = cache(async (slug: string, langCode?: PriceTrendsLangCode) =>
  fetchPostServerPriceTrendsProductDetail({ url: slug }, undefined, langCode));
