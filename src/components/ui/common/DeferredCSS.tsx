"use client";

import { useEffect, useState } from "react";

interface DeferredCSSProps {
  href: string;
}

/**
 * DeferredCSS - Loads CSS after the page has finished loading
 * Use this for non-critical CSS that doesn't affect above-the-fold content
 *
 * Usage:
 * <DeferredCSS href="/path/to/non-critical.css" />
 */
export default function DeferredCSS({ href }: DeferredCSSProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Use requestIdleCallback for non-critical CSS loading
    const loadCSS = () => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.onload = () => setLoaded(true);
      document.head.appendChild(link);
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadCSS);
    } else {
      // Fallback for browsers that don't support requestIdleCallback
      setTimeout(loadCSS, 1);
    }
  }, [href]);

  // Return a preload link for the stylesheet (helps with discovery)
  return !loaded ? (
    <link rel="preload" href={href} as="style" />
  ) : null;
}
