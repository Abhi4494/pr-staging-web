/**
 * PublicChrome — header + <main> + footer, shared by every consumer-facing page.
 *
 * WHY THIS FILE EXISTS (2026-08-26 — root-layout split)
 * ----------------------------------------------------
 * This is the former body of `src/app/(site)/(public)/layout.tsx`, lifted out
 * verbatim so BOTH public trees can render the identical chrome:
 *
 *   src/app/(site)/(public)/layout.tsx                   → EN routes
 *   src/app/(lang)/language_pages/[lang_code]/layout.tsx → /{lang}/... routes
 *
 * The localized tree had to move OUT of (site)/(public) to get its own root
 * layout (only a root layout may render <html>, and it must sit BELOW the
 * [lang_code] segment to know the language) — which means it also lost the
 * (public) layout it used to inherit. This component gives it back, with no
 * duplication.
 *
 * Output is byte-identical to the pre-split (public) layout.
 *
 * ---------------------------------------------------------------------------
 * 2026-05-04 note carried over: fetches live in `PR_HeaderServer` /
 * `PR_FooterServer` (sibling async server components), NOT here.
 *
 *   Before, the layout awaited `Promise.allSettled([counter, categories])`
 *   which blocked the layout segment from completing — which in turn blocked
 *   `{children}` (the page) from rendering. Net effect: the page waited on
 *   header data it didn't need.
 *
 *   By moving the fetches into a sibling server component, this component has
 *   no awaits and resolves synchronously. PR_HeaderServer, the page, and
 *   PR_FooterServer then render in parallel under the same RSC tree. Wall time
 *   becomes `max(header, page, footer)` instead of `header_data + page`.
 *
 *   `fetchCategoriesCached` is called by both header and footer wrappers —
 *   React.cache() + Next's fetch-cache dedupes that to a single network call
 *   per request. Cache hit-rate across requests is unchanged (same 1h ISR
 *   window).
 *
 * Admin / napes / websearch surfaces don't render this, so they still skip the
 * counter/categories fetch entirely.
 */
import { Suspense } from "react";
import PR_HeaderServer from "@/components/ui/pr_header/PR_HeaderServer";
import PR_FooterServer from "@/components/ui/pr_footer/PR_FooterServer";
import NavigationProgressBar from "@/components/ui/common/NavigationProgressBar";
// NavCornerLoader (small fixed bottom-right badge) — DROPPED 2026-09-01,
// same day it shipped: user asked to go back to a top-of-viewport progress
// bar instead (NavigationProgressBar above), this time `position: fixed`
// so it shows at any scroll position, not just at the top of the header.
// Component kept on disk as a no-op per the repo "do not delete old code"
// rule.
// import NavCornerLoader from "@/components/ui/common/NavCornerLoader";
// FloatingNav — bottom-right quick-access widget (FAQs / Contact Us / Login
// + scroll-to-top / scroll-to-bottom). Mirrors the V3 floating nav, trimmed
// per user request.
//
// 2026-05-25 (Fix 1a) — IMPORT MOVED into ClientOnlyWidgets, where it now
// lives alongside LiveChat / CookiesStrip / Toastify. Reason: it had no
// above-the-fold render output (returns null until scrollY > 200), yet its
// JS chunk was being downloaded + parsed + hydrated BEFORE the LCP H1 paint
// because of the eager server-layout import below. Deferring it via the
// rIC-driven ClientOnlyWidgets bucket shifts that work past first paint
// without changing user-visible behaviour. CLS-safe (position:fixed, first
// paint still returns null).
//
// OLD eager import — kept commented for traceability per the repo "do not
// delete old code" rule:
//   import FloatingNav from "@/components/ui/common/FloatingNav";
// and the <FloatingNav /> JSX usage at the bottom was removed in the same diff.

// OLD imports (kept for traceability — fetches moved into the wrappers above):
// import PR_Header from "@/components/ui/pr_header";
// import PR_Footer from "@/components/ui/pr_footer";
// import {
//   fetchCategoriesCached,
//   fetchCounterValuesCached,
// } from "@/lib/common/api.cached";
// import { API_COUNTER_TYPE } from "@/types";
 
export default function PublicChrome({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // OLD body — kept commented out per the repo "do not delete old code"
  // rule. The same fetch logic now lives inside PR_HeaderServer (counter +
  // categories) and PR_FooterServer (categories). This is no longer async.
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
      {/* NavigationProgressBar is `position: fixed` to the viewport (not
          scoped to the header box), so it's mounted here at the top of the
          tree rather than inside #root-header — it needs to show at the top
          of the screen at any scroll position, not just when the header
          itself is in view. useSearchParams() inside requires a local
          Suspense boundary for static rendering — see the loading.tsx note
          on why this can't just rely on (site)/loading.tsx (that boundary
          sits below the layout, not around it). Suspense fallback is null
          either way, so there's nothing to flash between. */}
      <Suspense fallback={null}>
        <NavigationProgressBar />
      </Suspense>
      {/* root-header / root-footer wrappers retained — legacy CSS hooks may
          target them, and keeping the IDs makes any in-flight ad-hoc styles
          continue to resolve. */}
      <div id="root-header" style={{ position: "relative" }}>
        <PR_HeaderServer />
      </div>
      <main className="space-y-[50px]">{children}</main>
      <div id="root-footer">
        <PR_FooterServer />
      </div>
      {/* OLD: FloatingNav was rendered here directly, as the last child of
          the public layout. Moved into ClientOnlyWidgets 2026-05-25 (Fix 1a)
          — same widget, just deferred via requestIdleCallback so its JS
          stops parsing before the LCP H1 can paint. CLS-safe (position:
          fixed; still returns null on first paint). Kept commented per the
          repo "do not delete old code" rule.
          <FloatingNav /> */}
    </>
  );
}
