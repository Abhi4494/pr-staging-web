"use client";

import { useEffect } from "react";
// import "./../../../app/globals-deferred.css"; // Import to let Next.js know about the file and hash it

/**
 * Loads non-critical CSS after the page has painted.
 * This keeps footer, section, gradient, and toast styles
 * out of the critical render path entirely.
 *
 * Place this component once in layout.tsx inside <body>.
 */
export default function DeferredStyles() {
  useEffect(() => {
    // Don't load twice if already injected (e.g. on navigation)
    if (document.getElementById("globals-deferred.css")) return;

    const loadCSS = () => {
      const link = document.createElement("link");
      link.id = "globals-deferred.css";
      link.rel = "stylesheet";
      // Next.js will hash and serve this from /_next/static/css/
      // Import the file in your layout to make Next.js aware of it,
      // then reference the hashed filename here — OR use the approach
      // below which imports it as a module so Next.js handles the URL.
      link.href = "/globals-deferred.css.css"; // see note below
      link.media = "all";
      document.head.appendChild(link);
    };

    // Use requestIdleCallback to load after paint, fallback for Safari
    if (typeof requestIdleCallback !== "undefined") {
      requestIdleCallback(loadCSS, { timeout: 2000 });
    } else {
      setTimeout(loadCSS, 200);
    }
  }, []);

  return null;
}
