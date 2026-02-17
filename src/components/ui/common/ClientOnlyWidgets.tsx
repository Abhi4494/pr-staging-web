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
    </>
  );
}
