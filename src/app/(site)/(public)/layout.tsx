/**
 * Public layout — header + footer for every consumer-facing page.
 *
 * Why fetch counters + categories here (not in (site)):
 *   PR_Header consumes both, PR_Footer consumes categories. Admin / napes /
 *   websearch don't render either, so doing the fetches here avoids ~2 API
 *   hits per request on those non-public surfaces.
 *
 * Both fetches go through the cached helpers (1h ISR window) — same cache
 * keys the old root layout used, so cache hit-rate is unchanged.
 *
 * Prop-passing (matches V2's existing pattern; SiteDataProvider port deferred).
 */
import PR_Header from "@/components/ui/pr_header";
import PR_Footer from "@/components/ui/pr_footer";
import {
  fetchCategoriesCached,
  fetchCounterValuesCached,
} from "@/lib/common/api.cached";
import { API_COUNTER_TYPE } from "@/types";

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Parallel fetch — same 2 cached calls the old root layout did, just relocated.
  // Promise.allSettled preserves the resilience semantics of the previous
  // root layout (one API miss does not crash the whole shell).
  const results = await Promise.allSettled([
    fetchCounterValuesCached(),
    fetchCategoriesCached(),
  ]);

  // --- Counter values (drives header tickers) ---
  let headerValues: API_COUNTER_TYPE = {} as API_COUNTER_TYPE;
  const counterResponse =
    results[0].status === "fulfilled" ? results[0].value : null;
  if (
    counterResponse &&
    typeof counterResponse !== "string" &&
    counterResponse.statusCode === 200 &&
    counterResponse.data
  ) {
    headerValues = counterResponse.data;
  }

  // --- Categories (drives header mega-menu + footer columns) ---
  const categoriesResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  const categories =
    categoriesResponse && Array.isArray(categoriesResponse.data)
      ? categoriesResponse.data
      : [];

  return (
    <>
      {/* root-header / root-footer wrappers retained: legacy CSS hooks may
          target them, and keeping the IDs makes any in-flight ad-hoc styles
          continue to resolve. */}
      <div id="root-header">
        <PR_Header
          headerValues={headerValues as API_COUNTER_TYPE}
          categories={categories}
        />
      </div>
      <main className="space-y-[50px]">{children}</main>
      <div id="root-footer">
        <PR_Footer categories={categories} />
      </div>
    </>
  );
}
