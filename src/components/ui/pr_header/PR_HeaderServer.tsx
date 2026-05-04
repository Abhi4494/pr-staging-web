/**
 * Async server-component wrapper around `<PR_Header />`.
 *
 * Why this exists:
 *   `PR_Header` is "use client" (it consumes the `useAuth()` hook and is
 *   interactive), so it cannot itself perform Next.js server-cached fetches.
 *   This wrapper does the fetching on the server and hands the resulting
 *   data to the client component as props.
 *
 * Why we moved the fetches here (off the public layout):
 *   In the public layout, the `await Promise.all([...])` blocked the layout
 *   segment from completing — which in turn blocked the page (children) from
 *   starting to render. By moving the fetches into a SIBLING server component,
 *   the layout no longer awaits anything. PR_HeaderServer, the page, and
 *   PR_FooterServer all render in parallel. Wall time becomes
 *   `max(header, page, footer)` instead of `header_data + page`.
 *
 * The fetches themselves are unchanged — same `fetchCounterValuesCached` /
 * `fetchCategoriesCached`, same 1h ISR window, same React.cache() dedupe.
 * `fetchCategoriesCached` is also called by PR_FooterServer; the cache()
 * + Next fetch-cache dedupe ensures only ONE underlying network call per
 * request.
 */
import {
  fetchCategoriesCached,
  fetchCounterValuesCached,
} from "@/lib/common/api.cached";
import { API_COUNTER_TYPE } from "@/types";
import PR_Header from "./index";

export default async function PR_HeaderServer() {
  // `allSettled` mirrors the resilience the public layout had — neither a
  // counter-API outage nor a categories-API outage should crash the header.
  // Both helpers already swallow errors and return null, so this is belt-
  // and-suspenders, but it preserves the prior behaviour exactly.
  const results = await Promise.allSettled([
    fetchCounterValuesCached(),
    fetchCategoriesCached(),
  ]);

  // --- Counter values (drives the report-count tickers in the Reports menu) ---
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

  // --- Categories (drives the Industries mega-menu in the header) ---
  const categoriesResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  const categories =
    categoriesResponse && Array.isArray(categoriesResponse.data)
      ? categoriesResponse.data
      : [];

  return <PR_Header headerValues={headerValues} categories={categories} />;
}
