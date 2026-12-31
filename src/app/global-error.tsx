"use client";

/**
 * Global error boundary — last-resort catch-all.
 *
 * Catches errors that escape every route-level error.tsx boundary, including:
 *   - Crashes inside the root or (site) layouts (e.g. fetchHeadScript /
 *     fetchCategories / fetchCounterValues failures that cascade)
 *   - Chunk loading failures after a deploy (stale hashes, bad network)
 *   - Anything that would otherwise render the bare "Application error: a
 *     server-side exception has occurred" Next.js fallback
 *
 * Must provide its own <html> and <body> because by the time this boundary
 * fires, the root layout itself may have crashed and there is no surrounding
 * shell. Inline styles for the same reason — globals.css may not have loaded.
 *
 * Related: see bug_application_error_chunk_failures memory — Application
 * error / chunk failures in production were the trigger for adding this.
 */
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Auto-recover from chunk load failures by hard-reloading the page.
    // A fresh HTML response gets the current chunk hashes, which avoids the
    // infinite "stale build serves old chunk URL" loop after a deploy.
    const isChunkError =
      error.message?.includes("Loading chunk") ||
      error.message?.includes("Failed to fetch") ||
      error.message?.includes("ChunkLoadError") ||
      error.message?.includes("Loading CSS chunk");

    // AUTO-RELOAD DISABLED (2026-12-22): user spec — show the error once, let the
    // user press Try Again / Go Home; no automatic refresh. Set true to restore.
    const AUTO_RELOAD_ENABLED = false;

    if (AUTO_RELOAD_ENABLED && isChunkError) {
      // ONE-SHOT RELOAD GUARD (added 2026-07-01).
      //
      // Original behaviour (kept below for reference) reloaded UNCONDITIONALLY:
      //   window.location.reload();
      //   return;
      //
      // Problem observed on /explore-opportunities: the page HTML is served
      // from Cloudflare with Next's default ISR header
      //   `s-maxage=3600, stale-while-revalidate=31532400` (~1 year SWR)
      // so after a deploy the edge keeps handing back STALE HTML that still
      // references the previous build's chunk hash (e.g. page-3a70….js). That
      // chunk 400/404s on the new origin -> ChunkLoadError -> this boundary
      // -> reload() -> SAME stale HTML -> loop forever (2000+ reloads/sec,
      // visible as the page "blinking" between global-error and the page).
      //
      // A plain reload() cannot fix this because it re-requests the same
      // edge-cached document. So: reload AT MOST ONCE per short window. If we
      // just reloaded and still hit a chunk error, the edge HTML is stale ->
      // stop reloading and fall through to render the error UI (Try Again /
      // Go Home) instead of trapping the user in an endless blink.
      //
      // NOTE: the durable fix is ops-side — purge the Cloudflare HTML cache
      // (and/or shorten the SWR on HTML documents) so fresh HTML with current
      // chunk hashes is served. This guard only prevents the infinite loop.
      const RELOAD_KEY = "chunk-reload-ts";
      const RELOAD_WINDOW_MS = 20_000; // don't auto-reload more than once / 20s
      const now = Date.now();
      let lastReload = 0;
      try {
        lastReload = Number(sessionStorage.getItem(RELOAD_KEY)) || 0;
      } catch {
        // sessionStorage blocked (private mode / sandboxed) — skip the guard,
        // but we still only reach here once per boundary mount.
      }

      if (now - lastReload > RELOAD_WINDOW_MS) {
        // First chunk error (or first in >20s): try a single recovery reload.
        // A genuinely-fixed deploy self-heals here on the first attempt.
        try {
          sessionStorage.setItem(RELOAD_KEY, String(now));
        } catch {
          // ignore — worst case we reload again on the next mount
        }
        window.location.reload();
        return;
      }
      // Else: we already reloaded within the window and STILL got a chunk
      // error -> stale edge HTML that a reload can't fix. Do NOT reload again;
      // fall through and render the visible error UI below.
    }

    // Non-chunk errors: surface to console so Sentry / browser devtools see them.
    console.error("GlobalError boundary caught an error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "Inter, sans-serif", margin: 0 }}>
        {/*
          data-testid: stable crash marker for automation testing. Shares the
          "app-error-boundary" id with the route-level (site)/error.tsx boundary
          (assert count === 0 to detect ANY crash); data-error-boundary="global"
          distinguishes a last-resort shell/layout crash from a route crash.
        */}
        <div
          data-testid="app-error-boundary"
          data-error-boundary="global"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            padding: "1rem",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "#141414" }}>
            Something went wrong
          </h2>
          <p style={{ color: "#545454", maxWidth: "28rem" }}>
            We encountered an unexpected error. Please try again or refresh the
            page.
          </p>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              onClick={() => reset()}
              style={{
                padding: "0.625rem 1.5rem",
                backgroundColor: "#7847dc",
                color: "#fff",
                borderRadius: "0.5rem",
                border: "none",
                cursor: "pointer",
                fontSize: "0.875rem",
              }}
            >
              Try Again
            </button>
            <button
              onClick={() => (window.location.href = "/")}
              style={{
                padding: "0.625rem 1.5rem",
                backgroundColor: "#fff",
                color: "#141414",
                borderRadius: "0.5rem",
                border: "1px solid #e5e7eb",
                cursor: "pointer",
                fontSize: "0.875rem",
              }}
            >
              Go Home
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
