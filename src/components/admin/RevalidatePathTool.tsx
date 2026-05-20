// =========================================================================
// RevalidatePathTool — interactive "revalidate any page by path" widget.
// =========================================================================
//
// Why client component:
//   Needs a controlled text input + onClick + loading/result state, so it
//   can't be a server component. Kept as a small leaf so the parent admin
//   page (/admin/revalidate) stays server-rendered — only this widget's
//   JS ships to the client.
//
// What it does:
//   1. Lets the operator type ANY absolute path (e.g. /blog/my-post) OR
//      click one of the preset route chips to fill the box.
//   2. POSTs `{ path }` to /api/revalidate/path, which calls
//      revalidatePath(path) on the server — evicting that page's cached
//      render so the next request regenerates it from the backend for
//      ALL users.
//   3. Shows loading state + the JSON result (success / failure).
//
// Why this exists (the incident it solves):
//   A page got cached in a dataless render (an API hiccupped while ISR
//   regenerated it) and that bad version is now served to everyone.
//   Pasting the page's path here and clicking the button drops the stale
//   cache so the next visit re-fetches and re-caches the good version.
//
// Why presets:
//   The common ISR routes (homepage, listings, detail templates) are the
//   usual suspects. Chips save typing and document which routes are
//   cached. The free-text box covers everything else — including a
//   specific dynamic URL like /blog/some-exact-slug, which is what you
//   want when ONE detail page is stuck (not the whole [slug] template).

"use client";

import { useState } from "react";

// Shape returned by /api/revalidate/path. Mirror of the NextResponse JSON
// in `src/app/api/revalidate/path/route.ts`.
type RevalidateResult = {
  revalidated: boolean;
  timestamp?: string;
  path?: string;
  type?: "page" | "layout" | null;
  error?: string;
};

// Preset routes = the pages that sit behind ISR / unstable_cache today
// (per the data-fetching audit). Clicking a chip just fills the input —
// the operator still presses the button, so a misclick costs nothing.
//
// NOTE on the dynamic-route entries (paths containing "[slug]"): typing a
// literal "[slug]" path WITHOUT a type does nothing useful — Next.js
// treats it as a literal pathname that matches no real URL. To bust ALL
// pages of a dynamic template you need the `type: "page"` form, which the
// API supports but this v1 UI does not yet expose (keeps the common case
// — "heal ONE concrete URL" — dead simple). For a template-wide bust,
// call the API directly with `{ path: "/blog/[slug]", type: "page" }`.
// The chips below therefore use a concrete example slug placeholder so
// the operator remembers to swap in the real slug.
const PRESET_ROUTES: { label: string; path: string; note?: string }[] = [
  { label: "Homepage", path: "/" },
  { label: "Blogs listing", path: "/blogs" },
  { label: "Press releases", path: "/pressreleases" },
  { label: "Newsletter listing", path: "/newsletter" },
  {
    label: "Blog detail",
    path: "/blog/",
    note: "append the exact slug",
  },
  {
    label: "News & article detail",
    path: "/news-and-articles/",
    note: "append the exact slug",
  },
  {
    label: "Newsletter detail",
    path: "/newsletter/",
    note: "append the exact slug",
  },
  {
    label: "Cost analysis (RD)",
    path: "/cost-analysis/",
    note: "append the exact slug",
  },
  {
    label: "Reports (RD)",
    path: "/reports/",
    note: "append the exact slug",
  },
  {
    label: "PCR store",
    path: "/production-cost-report-store/",
    note: "append the exact slug",
  },
  {
    label: "Resource center",
    path: "/resource-center/",
    note: "append the exact slug",
  },
];

function RevalidatePathTool() {
  // Controlled input for the path being revalidated.
  const [path, setPath] = useState("");
  // Three discrete UI states: idle → loading → done (result surfaced).
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [result, setResult] = useState<RevalidateResult | null>(null);

  // Trim once for both the disabled-guard and the request payload.
  const trimmedPath = path.trim();
  // Disable the button unless the box holds a plausible absolute path.
  // (The API re-validates server-side; this is just a fast UX guard.)
  const isPathValid = trimmedPath.startsWith("/") && trimmedPath.length > 0;

  const handleRevalidate = async () => {
    if (!isPathValid || status === "loading") return;
    setStatus("loading");
    setResult(null);
    try {
      const res = await fetch("/api/revalidate/path", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: trimmedPath }),
      });
      const json = (await res.json()) as RevalidateResult;
      setResult(json);
    } catch (err) {
      // Network / parse error → surface as a synthetic failed result so
      // the user sees a message instead of an unhandled rejection.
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
      {/* Preset route chips — clicking one fills the input box. */}
      <div className="mb-4">
        <p className="text-sm font-medium text-[#101828] mb-2">
          Common cached routes
        </p>
        <div className="flex flex-wrap gap-2">
          {PRESET_ROUTES.map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setPath(r.path)}
              title={r.note ? `${r.path} — ${r.note}` : r.path}
              className="text-xs bg-gray-100 hover:bg-gray-200 text-[#4A5565] px-3 py-1.5 rounded-full border border-gray-200 transition-colors"
            >
              {r.label}
              {r.note && <span className="text-[#98A2B3]"> ↦</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Path input + submit. Enter key also triggers the revalidation. */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <input
          type="text"
          value={path}
          onChange={(e) => setPath(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleRevalidate();
          }}
          placeholder="/blog/my-exact-slug"
          className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-base text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-transparent"
        />
        <button
          type="button"
          onClick={handleRevalidate}
          disabled={!isPathValid || status === "loading"}
          className="inline-flex items-center justify-center gap-2.5 bg-[#6B46C1] text-white text-base font-medium px-6 py-3 rounded-lg hover:bg-[#5B3AA8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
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
            <>Revalidate page</>
          )}
        </button>
      </div>

      {/* Hint line — clarifies the "specific URL vs whole template" gotcha. */}
      <p className="text-xs text-[#98A2B3] mt-2">
        Enter the exact URL of the stuck page (e.g. <code>/blog/my-post</code>).
        The next visit re-renders it fresh from the backend for every user.
      </p>

      {/* Result panel — only after a request completes. */}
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
              ? "Page cache cleared successfully."
              : "Revalidation failed."}
          </p>
          {result.path && (
            <p className="text-sm mb-1">
              <span className="font-medium">Path:</span>{" "}
              <code className="text-xs bg-white/60 px-1.5 py-0.5 rounded">
                {result.path}
              </code>
            </p>
          )}
          {result.timestamp && (
            <p className="text-xs opacity-80 mb-1">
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

export default RevalidatePathTool;
