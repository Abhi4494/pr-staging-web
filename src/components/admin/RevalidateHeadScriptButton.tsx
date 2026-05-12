// =========================================================================
// RevalidateHeadScriptButton — interactive button for /admin/revalidate's
// "Head Scripts" section.
// =========================================================================
//
// Why client component:
//   Needs onClick + state (loading / result message), so it can't be a
//   server component. Kept as a small leaf so the parent admin page
//   stays server-rendered and we only ship JS for the button itself —
//   identical posture to RevalidateAuthorsButton /
//   RevalidateRobotsButton.
//
// What it does:
//   1. POSTs to `/api/revalidate/head-script` (no body — the API
//      revalidates a single fixed tag).
//   2. Shows loading state while the request is in flight.
//   3. Renders the JSON response (success/failure + the revalidated
//      tag name).

"use client";

import { useState } from "react";

// Shape returned by POST /api/revalidate/head-script. Mirror of the
// NextResponse JSON in `src/app/api/revalidate/head-script/route.ts`.
type RevalidateResult = {
  revalidated: boolean;
  timestamp?: string;
  tag?: string;
  error?: string;
};

function RevalidateHeadScriptButton() {
  // Three discrete UI states — same machine as the sibling buttons:
  //   - idle:    ready to click
  //   - loading: request in flight
  //   - done:    response received (success or fail surfaced via `result`)
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [result, setResult] = useState<RevalidateResult | null>(null);

  // Click handler — fetches the API and stores the response.
  // The fetch IS wrapped in try/catch so a network failure surfaces a
  // friendly error instead of the unhandled-rejection overlay.
  const handleClick = async () => {
    setStatus("loading");
    setResult(null);
    try {
      const res = await fetch("/api/revalidate/head-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Empty body — the API takes no parameters today.
        body: JSON.stringify({}),
      });
      const json = (await res.json()) as RevalidateResult;
      setResult(json);
    } catch (err) {
      // Network error / parse error → surface as a fake "result" so the
      // result panel still renders something useful.
      setResult({
        revalidated: false,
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
            Revalidating…
          </>
        ) : (
          <>Revalidate head scripts</>
        )}
      </button>

      {/* Result panel — only visible after a request completes. */}
      {status === "done" && result && (
        <div
          className={`mt-6 p-4 rounded-lg border ${
            result.revalidated
              ? "bg-green-50 border-green-200 text-green-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <p className="font-medium mb-2">
            {result.revalidated
              ? "Head-script cache cleared successfully."
              : "Revalidation failed."}
          </p>
          {result.timestamp && (
            <p className="text-xs opacity-80 mb-2">
              {new Date(result.timestamp).toLocaleString()}
            </p>
          )}
          {result.error && (
            <p className="text-sm mb-2">
              <span className="font-medium">Error:</span> {result.error}
            </p>
          )}
          {result.tag && (
            <p className="text-sm flex items-center gap-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  result.revalidated ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span>Revalidated tag:</span>
              <code className="text-xs bg-white/60 px-1.5 py-0.5 rounded">
                {result.tag}
              </code>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default RevalidateHeadScriptButton;
