// =========================================================================
// RevalidateRedirectsButton — interactive button for /admin/revalidate's
// "Redirect Cache (middleware)" section.
// =========================================================================
//
// Why client component:
//   Needs onClick + loading/result state, so it can't be a server component.
//   Kept as a small leaf so the parent admin page stays server-rendered —
//   same posture as RevalidateRobotsButton / RevalidateAuthorsButton.
//
// What it does:
//   Hits GET /api/revalidate/redirects — which is NOT a route handler but is
//   intercepted by src/middleware.ts. The middleware clears its in-memory
//   redirect-lookup cache (the one that removed the ~1.3–3s site-wide TTFB
//   tax) and returns a JSON summary. Use this after editing a redirect in the
//   admin panel so the change goes live without waiting the 30-min TTL.
//
// IMPORTANT (multi-worker prod): an HTTP bust reaches ONE worker. On a single
// `next start` process that's everything; on a multi-worker/clustered prod the
// other workers self-heal at the 30-min TTL. See the middleware header.
//
// AUTH: if REVALIDATE_TOKEN is set server-side, the middleware requires a
// matching ?token=… . This admin page is host-gated to localhost / *.vercel.app
// (no token needed there), so the button calls the endpoint without one; for a
// token-protected environment, append it manually.

"use client";

import { useState } from "react";

// Shape returned by the middleware purge handler (see src/middleware.ts).
type PurgeResult = {
  purged: boolean;
  cleared?: number;
  ttlMinutes?: number;
  timestamp?: string;
  error?: string;
};

function RevalidateRedirectsButton() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [result, setResult] = useState<PurgeResult | null>(null);

  const handleClick = async () => {
    setStatus("loading");
    setResult(null);
    try {
      // GET (not POST) — the middleware handler accepts any method; GET keeps
      // it trivially testable from the address bar too.
      const res = await fetch("/api/revalidate/redirects", { method: "GET" });
      const json = (await res.json()) as PurgeResult;
      setResult(json);
    } catch (err) {
      setResult({
        purged: false,
        error: err instanceof Error ? err.message : "Unknown network error",
      });
    } finally {
      setStatus("done");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={status === "loading"}
        className="inline-flex items-center gap-2.5 bg-[#6B46C1] text-white text-base font-medium px-6 py-3 rounded-lg hover:bg-[#5B3AA8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {status === "loading" ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Clearing…
          </>
        ) : (
          <>Clear redirect cache</>
        )}
      </button>

      {/* Result panel — only visible after a request completes. */}
      {status === "done" && result && (
        <div
          className={`mt-6 p-4 rounded-lg border ${
            result.purged
              ? "bg-green-50 border-green-200 text-green-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <p className="font-medium mb-2">
            {result.purged
              ? "Redirect cache cleared on this worker."
              : "Purge failed."}
          </p>
          {typeof result.cleared === "number" && (
            <p className="text-sm mb-2">
              <span className="font-medium">Entries cleared:</span>{" "}
              {result.cleared}
              {typeof result.ttlMinutes === "number" && (
                <> (TTL {result.ttlMinutes} min)</>
              )}
            </p>
          )}
          {result.timestamp && (
            <p className="text-xs opacity-80 mb-2">
              {new Date(result.timestamp).toLocaleString()}
            </p>
          )}
          {result.error && (
            <p className="text-sm">
              <span className="font-medium">Error:</span> {result.error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default RevalidateRedirectsButton;
