"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import LiveChat only when needed
const LiveChatWidget = dynamic(
  () => import("@livechat/widget-react").then((mod) => mod.LiveChatWidget),
  { ssr: false },
);

/**
 * Deferred LiveChat - Only loads on first user interaction
 * Saves 25KB+ of unused JS on initial page load
 * Triggers on: mousemove, scroll, keydown, touchstart
 */
function LiveChat() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // If already loaded, skip
    if (shouldLoad) return;

    const events = ["mousemove", "scroll", "keydown", "touchstart"];

    const loadLiveChat = () => {
      setShouldLoad(true);
      // Remove all listeners after first trigger
      events.forEach((event) => {
        window.removeEventListener(event, loadLiveChat, { capture: true });
      });
    };

    // Add listeners with capture to catch events early
    events.forEach((event) => {
      window.addEventListener(event, loadLiveChat, {
        capture: true,
        once: true,
        passive: true,
      });
    });

    // Fallback: Load after 5 seconds if no interaction
    const fallbackTimer = setTimeout(() => {
      loadLiveChat();
    }, 5000);

    return () => {
      clearTimeout(fallbackTimer);
      events.forEach((event) => {
        window.removeEventListener(event, loadLiveChat, { capture: true });
      });
    };
  }, [shouldLoad]);

  if (!shouldLoad) {
    return null;
  }

  const licenseKey = process.env.NEXT_PUBLIC_LIVE_CHAT_LICENSE;

  if (!licenseKey) {
    console.warn("LiveChat license key is missing.");
    return null;
  }

  return <LiveChatWidget license={licenseKey} />;
}

export default LiveChat;
