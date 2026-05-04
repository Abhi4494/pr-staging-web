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

    if (isChunkError) {
      window.location.reload();
      return;
    }

    // Non-chunk errors: surface to console so Sentry / browser devtools see them.
    console.error("GlobalError boundary caught an error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "Inter, sans-serif", margin: 0 }}>
        <div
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
