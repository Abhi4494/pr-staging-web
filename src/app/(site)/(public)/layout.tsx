/**
 * Public layout — header + footer for every consumer-facing page.
 *
 * 2026-05-04 update: fetches MOVED OUT of this layout into
 *   `PR_HeaderServer` / `PR_FooterServer` (sibling async server components).
 *
 *   Before, the layout awaited `Promise.allSettled([counter, categories])`
 *   which blocked the layout segment from completing — which in turn
 *   blocked `{children}` (the page) from rendering. Net effect: the page
 *   waited on header data it didn't need.
 *
 *   By moving the fetches into a sibling server component, the layout has
 *   no awaits and resolves synchronously. PR_HeaderServer, the page, and
 *   PR_FooterServer then render in parallel under the same RSC tree.
 *   Wall time becomes `max(header, page, footer)` instead of
 *   `header_data + page`.
 *
 *   `fetchCategoriesCached` is now called by both header and footer
 *   wrappers — React.cache() + Next's fetch-cache dedupes that to a single
 *   network call per request. Cache hit-rate across requests is unchanged
 *   (same 1h ISR window).
 *
 * Admin / napes / websearch surfaces don't render this layout, so they
 * still skip the counter/categories fetch entirely.
 */
import PR_HeaderServer from "@/components/ui/pr_header/PR_HeaderServer";
import PR_FooterServer from "@/components/ui/pr_footer/PR_FooterServer";
// FloatingNav — bottom-right quick-access widget (FAQs / Contact Us / Login
// + scroll-to-top / scroll-to-bottom). Mirrors the V3 floating nav, trimmed
// per user request.
// Direct import (not `next/dynamic`): this file is a Server Component, and
// Next.js 15 forbids `dynamic(..., { ssr: false })` in Server Components.
// FloatingNav is itself marked "use client" so it still forms its own
// client boundary — it's just included in the RSC payload normally. The
// component renders nothing visible until hydration (scroll listeners,
// state, etc. only kick in client-side), so CLS / LCP stay untouched.
import FloatingNav from "@/components/ui/common/FloatingNav";

// OLD imports (kept for traceability — fetches moved into the wrappers above):
// import PR_Header from "@/components/ui/pr_header";
// import PR_Footer from "@/components/ui/pr_footer";
// import {
//   fetchCategoriesCached,
//   fetchCounterValuesCached,
// } from "@/lib/common/api.cached";
// import { API_COUNTER_TYPE } from "@/types";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // OLD body — kept commented out per the repo "do not delete old code"
  // rule. The same fetch logic now lives inside PR_HeaderServer (counter +
  // categories) and PR_FooterServer (categories). Layout is no longer async.
  //
  //   const results = await Promise.allSettled([
  //     fetchCounterValuesCached(),
  //     fetchCategoriesCached(),
  //   ]);
  //
  //   let headerValues: API_COUNTER_TYPE = {} as API_COUNTER_TYPE;
  //   const counterResponse =
  //     results[0].status === "fulfilled" ? results[0].value : null;
  //   if (
  //     counterResponse &&
  //     typeof counterResponse !== "string" &&
  //     counterResponse.statusCode === 200 &&
  //     counterResponse.data
  //   ) {
  //     headerValues = counterResponse.data;
  //   }
  //
  //   const categoriesResponse =
  //     results[1].status === "fulfilled" ? results[1].value : null;
  //   const categories =
  //     categoriesResponse && Array.isArray(categoriesResponse.data)
  //       ? categoriesResponse.data
  //       : [];

  return (
    <>
      {/* root-header / root-footer wrappers retained — legacy CSS hooks may
          target them, and keeping the IDs makes any in-flight ad-hoc styles
          continue to resolve. */}
      <div id="root-header">
        <PR_HeaderServer />
      </div>
      <main className="space-y-[50px]">{children}</main>
      <div id="root-footer">
        <PR_FooterServer />
      </div>
      {/* Floating quick-access widget — public chrome only. Rendered last so
          it sits on top of the page; positioning is `fixed` so it doesn't
          affect document flow / CLS. */}
      <FloatingNav />
    </>
  );
}
