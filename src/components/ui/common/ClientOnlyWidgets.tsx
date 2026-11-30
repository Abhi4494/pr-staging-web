"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Lazy load all non-critical client widgets
// None of these affect LCP or initial render — load them after hydration
const LiveChat = dynamic(() => import("@/components/ui/common/LiveChatWidget"), {
  ssr: false,
});

const CookiesStrip = dynamic(() => import("@/components/ui/common/CookiesStrip"), {
  ssr: false,
});

const Toastify = dynamic(
  () => import("@/components/ui/common/toaster/v1/Toast"),
  { ssr: false }
);

// ── Fix 1a (2026-05-25) — FloatingNav moved here from the public layout. ────
//
// PREVIOUS ARRANGEMENT
//   `(site)/(public)/layout.tsx` imported FloatingNav directly:
//     `import FloatingNav from "@/components/ui/common/FloatingNav";`
//   That made its JS chunk part of the public-layout client bundle. The browser
//   downloaded + parsed + hydrated FloatingNav BEFORE the LCP H1 was allowed to
//   paint, even though FloatingNav itself renders `null` until the user has
//   scrolled past 200 px (see FloatingNav.tsx:115).
//
// WHY MOVE IT
//   FloatingNav has zero above-the-fold render output. It only matters once the
//   user scrolls. So it belongs alongside LiveChat / CookiesStrip / Toastify —
//   "non-critical client widgets" deferred via requestIdleCallback until AFTER
//   the page has painted. Same `ssr: false` dynamic-import shape; same rIC
//   defer; just one more widget in the post-paint bucket.
//
// CWV IMPACT (per the standing per-change rule):
//   LCP:  ⬇ (FloatingNav's chunk no longer parses pre-LCP)
//   FCP:  ⬇ small (less paint-blocking JS)
//   CLS:  unchanged (still `position: fixed`, returns null on first paint)
//   INP:  unchanged
//   TBT:  ⬇ small (parse/hydration shifts to idle time)
//   TTFB: unchanged
//
// NOTE: FloatingNav still self-gates on `scrollY > 200` once it mounts, so the
// only user-visible change is a ~tens-of-ms later first appearance for users
// who scroll within the very first idle frame after paint — within tolerance.
// ───────────────────────────────────────────────────────────────────────────
const FloatingNav = dynamic(() => import("@/components/ui/common/FloatingNav"), {
  ssr: false,
});

export default function ClientOnlyWidgets() {
  // Delay rendering until after the browser has painted the page.
  // This keeps ALL three widgets completely out of the critical path.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // requestIdleCallback fires when the browser is idle (after paint + JS hydration).
    // Falls back to a short setTimeout for Safari, which doesn't support rIC.
    const schedule =
      typeof requestIdleCallback !== "undefined"
        ? (cb: () => void) => requestIdleCallback(cb, { timeout: 3000 })
        : (cb: () => void) => setTimeout(cb, 300);

    schedule(() => setMounted(true));
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Toastify />
      <LiveChat />
      <CookiesStrip />
      {/* FloatingNav joined this bucket 2026-05-25 (Fix 1a). It already
          self-hides until scrollY > 200, so positioning here just defers its
          JS chunk from "pre-LCP" to "post-paint idle". */}
      <FloatingNav />
    </>
  );
}
