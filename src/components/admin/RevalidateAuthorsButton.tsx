// =========================================================================
// RevalidateAuthorsButton — interactive button for /admin/revalidate-authors.
// =========================================================================
//
// Why client component:
//   The button needs onClick + state (loading / result message), so it
//   can't be a server component. Kept as a small leaf so the parent
//   admin page stays server-rendered and we only ship JS for the
//   button itself.
//
// What it does:
//   1. POSTs to `/api/revalidate/authors` (no body — defaults to
//      revalidating ALL three author tags).
//   2. Shows loading state while the request is in flight.
//   3. Renders the JSON response (success/failure + per-tag results).
//
// Why no body / per-tag toggles in v1:
//   The admin team asked for "one button to bust everything" first.
//   Per-tag toggles can be added later if granularity is needed (the
//   API route already supports `{ tags: [...] }` body filtering).

"use client";

import { useState } from "react";

// Shape returned by POST /api/revalidate/authors. Mirror of the
// NextResponse JSON in `src/app/api/revalidate/authors/route.ts`.
type RevalidateResult = {
  revalidated: boolean;
  timestamp?: string;
  results?: Array<{ tag: string; ok: boolean; error?: string }>;
  error?: string;
  validTags?: string[];
};

function RevalidateAuthorsButton() {
  // Three discrete UI states:
  //   - idle: ready to click
  //   - loading: request in flight
  //   - done: response received (success or fail surfaced via `result`)
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [result, setResult] = useState<RevalidateResult | null>(null);

  // Click handler — fetches the API and stores the response.
  // No try/catch on `setResult` because state-setters don't throw.
  // The fetch IS wrapped in try/catch so a network failure surfaces a
  // friendly error instead of the unhandled-rejection overlay.
  const handleClick = async () => {
    setStatus("loading");
    setResult(null);
    try {
      const res = await fetch("/api/revalidate/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Empty body → API revalidates ALL author tags (default).
        body: JSON.stringify({}),
      });
      const json = (await res.json()) as RevalidateResult;
      setResult(json);
    } catch (err) {
      // Network error / parse error → surface as a fake "result".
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
          <>Revalidate all author caches</>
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
              ? "Cache cleared successfully."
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
          {result.results && result.results.length > 0 && (
            <ul className="text-sm space-y-1 mt-2">
              {result.results.map((r) => (
                <li key={r.tag} className="flex items-center gap-2">
                  <span
                    className={`inline-block w-2 h-2 rounded-full ${
                      r.ok ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <code className="text-xs bg-white/60 px-1.5 py-0.5 rounded">
                    {r.tag}
                  </code>
                  {r.error && <span className="text-xs">— {r.error}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default RevalidateAuthorsButton;
