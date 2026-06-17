// =========================================================================
// RevalidateRDGroupButton — "bust an ENTIRE RD route template" widget for
// /admin/revalidate's "RD Pages (whole template)" section.
// =========================================================================
//
// Why this exists (2026-06-17):
//   The RD detail routes (/reports/[slug], /cost-analysis/[slug],
//   /production-cost-report-store/[slug], /resource-center/[slug]) are
//   served via page-level `export const revalidate = 300`. After a SEO /
//   editorial push that touches MANY slugs of one route type (e.g. a
//   template tweak that re-renders every report), busting them ONE concrete
//   URL at a time via RevalidatePathTool is tedious and error-prone.
//
//   Next.js exposes a single-call "bust every page of a dynamic template"
//   mode: `revalidatePath("/reports/[slug]", "page")`. The literal route
//   pattern (with the `[slug]` placeholder) + `type: "page"` marks the
//   Full Route Cache entries for ALL matching pages stale at once. Our
//   existing `/api/revalidate/path` route already accepts `{ path, type }`
//   and forwards `type` straight to revalidatePath — so this widget needs
//   NO new API route; it just calls that primitive with the template path
//   and `type: "page"`.
//
// Why a SEPARATE widget from RevalidatePathTool:
//   RevalidatePathTool v1 deliberately hides the `type` field to keep the
//   common case ("heal ONE stuck concrete URL") dead simple — its own
//   comment flags that a `[slug]` path without a type is a silent no-op.
//   The template-wide bust is a BROADER-blast action (re-gens up to
//   hundreds of pages on next visit), so it gets its own clearly-labeled
//   section with fixed preset buttons rather than a free-text box — no way
//   to fat-finger the wrong template.
//
// Why client component:
//   Needs onClick + per-group loading/result state, so it can't be a server
//   component. Kept as a small leaf so the parent admin page stays
//   server-rendered — identical posture to RevalidateRobotsButton.
//
// Blast-radius caveat (surfaced in the section copy too):
//   `type: "page"` clears Next's OWN Full Route Cache for the template. It
//   does NOT purge any upstream Cloudflare / IIS-ARR edge cache — those are
//   independent layers (same limitation as robots/sitemap). Pages re-gen
//   lazily on the next visit, exactly like the 300s TTL already does, so
//   there is no thundering-herd at click time.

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

// The 4 RD detail route templates. `path` is the dynamic-route LITERAL
// (with the `[slug]` placeholder) — paired with `type: "page"` server-side
// this busts every concrete slug of that route in one call. `label` is the
// human name shown on the button.
const RD_GROUPS: { label: string; path: string }[] = [
  { label: "All Reports", path: "/reports/[slug]" },
  { label: "All Cost Analysis", path: "/cost-analysis/[slug]" },
  { label: "All PCR Store", path: "/production-cost-report-store/[slug]" },
  { label: "All Resource Center", path: "/resource-center/[slug]" },
];

function RevalidateRDGroupButton() {
  // `loadingPath` tracks WHICH group's request is in flight (so only that
  // button shows the spinner / disables). null = no request running.
  const [loadingPath, setLoadingPath] = useState<string | null>(null);
  // Last completed result + the group label it belongs to (for the panel).
  const [result, setResult] = useState<RevalidateResult | null>(null);
  const [resultLabel, setResultLabel] = useState<string | null>(null);

  // Click handler — POSTs the template literal + type:"page" so the API
  // busts every matching slug at once.
  const handleClick = async (group: { label: string; path: string }) => {
    if (loadingPath) return; // one bust at a time — avoid overlapping state
    setLoadingPath(group.path);
    setResult(null);
    setResultLabel(group.label);
    try {
      const res = await fetch("/api/revalidate/path", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `type: "page"` is the bit that turns the `[slug]` literal into a
        // template-wide bust (vs a no-op literal-path match).
        body: JSON.stringify({ path: group.path, type: "page" }),
      });
      const json = (await res.json()) as RevalidateResult;
      setResult(json);
    } catch (err) {
      // Network / parse error → synthetic failed result so the panel still
      // renders something useful instead of an unhandled rejection.
      setResult({
        revalidated: false,
        error: err instanceof Error ? err.message : "Unknown network error",
      });
    } finally {
      setLoadingPath(null);
    }
  };

  return (
    <div>
      {/* One button per RD route template. Wraps on small screens. */}
      <div className="flex flex-wrap gap-3">
        {RD_GROUPS.map((group) => {
          const isLoading = loadingPath === group.path;
          return (
            <button
              key={group.path}
              type="button"
              onClick={() => handleClick(group)}
              // Disable EVERY button while any request is in flight so we
              // never fire two overlapping busts (which would clobber the
              // shared result panel state).
              disabled={loadingPath !== null}
              title={`Revalidate ${group.path} (type: page) — all slugs of this route`}
              className="inline-flex items-center gap-2.5 bg-[#6B46C1] text-white text-base font-medium px-6 py-3 rounded-lg hover:bg-[#5B3AA8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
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
                <>{group.label}</>
              )}
            </button>
          );
        })}
      </div>

      {/* Result panel — only after a request completes (loadingPath back to
          null AND a result exists). */}
      {loadingPath === null && result && (
        <div
          className={`mt-6 p-4 rounded-lg border ${
            result.revalidated
              ? "bg-green-50 border-green-200 text-green-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <p className="font-medium mb-2">
            {result.revalidated
              ? `${resultLabel ?? "Template"} — all slugs queued for refresh.`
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
          {result.path && (
            <p className="text-sm flex items-center gap-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  result.revalidated ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span>Revalidated template:</span>
              <code className="text-xs bg-white/60 px-1.5 py-0.5 rounded">
                {result.path}
              </code>
              {result.type && (
                <code className="text-xs bg-white/60 px-1.5 py-0.5 rounded">
                  type: {result.type}
                </code>
              )}
            </p>
          )}
          {result.revalidated && (
            <p className="text-xs opacity-80 mt-2">
              Each page re-renders from the backend on its next visit. Edge
              (Cloudflare / IIS) cache is a separate layer and not affected
              by this action.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default RevalidateRDGroupButton;
