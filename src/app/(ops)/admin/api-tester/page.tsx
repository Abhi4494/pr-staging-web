// =========================================================================
// /admin/api-tester — Postman-style ad-hoc HTTP request tester.
// =========================================================================
//
// Why this page exists (2026-05-12):
//   Engineering/QA periodically need to hit an arbitrary backend endpoint
//   with a custom method/headers/body to verify a response shape,
//   reproduce a bug, or eyeball a new admin-panel API before wiring it
//   into the app. Postman/Insomnia work, but a built-in tester:
//     - shares the same network reachability as the deployed app
//       (Vercel preview can hit internal services the user's laptop
//       might not),
//     - removes the "did you forget the x-auth-token?" footgun (the
//       proxy can auto-inject `x-auth-token` from
//       NEXT_PUBLIC_API_KEY when checked),
//     - leaves a single canonical place teammates know about instead
//       of trading personal Postman collections.
//
// Why it lives under (ops):
//   Internal-only tool. Reuses the (ops) layout — no PR_Header,
//   no analytics, no head scripts, no chrome. Same posture as
//   /admin/revalidate.
//
// Why a server-side proxy (see /api/admin/api-tester):
//   Browsers enforce CORS, so a direct client-side fetch from this UI
//   would fail for most real APIs. Postman bypasses CORS because it's
//   a native client. To match that UX we proxy through our server.
//
// Auth posture:
//   No login gate. Two layers of defense instead:
//     1. Host gate (this file) — page returns 404 outside
//        localhost / *.vercel.app, so production users can't reach the
//        UI at all.
//     2. Same host gate inside the proxy route — even if someone
//        guesses the API URL, the route 404s in production.
//   This is the same posture as /admin/revalidate. A real auth gate
//   should land before this ever goes to a public URL.
//
// SEO:
//   robots: noindex, nofollow. Not content; never index.

import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import ApiTester from "@/components/admin/ApiTester";

export const metadata: Metadata = {
  title: "API Tester — Admin",
  description: "Internal HTTP request tester for ad-hoc API checks.",
  robots: {
    index: false,
    follow: false,
  },
};

// =========================================================================
// Host gate — only render on localhost or *.vercel.app.
// =========================================================================
//
// Copy-aligned with the gate in /admin/revalidate/page.tsx so both
// surfaces share identical access rules. If we ever centralize this,
// extract to `src/lib/admin/host-gate.ts` — for now duplicating two
// 20-line functions is cheaper than another shared util.
//
// Why host-based, not env-based:
//   Vercel preview builds run with `NODE_ENV=production`, so a
//   NODE_ENV check would also lock previews out. Vercel's own
//   `VERCEL_ENV=preview` works but doesn't cover localhost. Reading
//   the request host header covers both with one rule.
function isAllowedHost(host: string | null): boolean {
  if (!host) return false;
  const lower = host.toLowerCase();
  // localhost / 127.0.0.1 / 0.0.0.0 — any port via .startsWith().
  if (
    lower.startsWith("localhost") ||
    lower.startsWith("127.0.0.1") ||
    lower.startsWith("0.0.0.0")
  ) {
    return true;
  }
  // Vercel preview deployments — the canonical production domain
  // (procurementresource.com) is NOT *.vercel.app, so this gate keeps
  // production out while letting per-PR previews through.
  if (lower.endsWith(".vercel.app")) {
    return true;
  }
  return false;
}

export default async function ApiTesterPage() {
  // -----------------------------------------------------------------------
  // Host gate — see `isAllowedHost` JSDoc for the reasoning.
  // We read both `host` and `x-forwarded-host` so reverse-proxied setups
  // (where the original Host header gets rewritten by an upstream proxy)
  // still see the public-facing domain. If EITHER is allowed, render;
  // otherwise call notFound() so the styled 404 page takes over.
  // -----------------------------------------------------------------------
  const headerList = await headers();
  const host = headerList.get("host");
  const forwardedHost = headerList.get("x-forwarded-host");
  if (!isAllowedHost(host) && !isAllowedHost(forwardedHost)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* ----------------------------------------------------------------
            Page header — short, factual. The tool itself is the content;
            the header just explains scope + safety posture so visitors
            don't wonder why "send" can hit any URL.
         ---------------------------------------------------------------- */}
        <header className="mb-8">
          <h1 className="font-heading text-3xl font-medium text-[#101828] mb-2">
            API Tester
          </h1>
          <p className="text-base text-[#4A5565] leading-7">
            Send an ad-hoc HTTP request to any URL and inspect the
            response. Requests are proxied through this server, so
            CORS does not apply — pretty much like Postman.
          </p>
          <p className="text-sm text-[#4A5565] leading-6 mt-2">
            <span className="font-medium">Visibility:</span> this page
            is hidden on the public production hostname and only renders
            on <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">localhost</code>
            {" "}and{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">*.vercel.app</code>
            {" "}preview deployments.
          </p>
        </header>

        {/* ----------------------------------------------------------------
            The form + response panel. Lives in its own client component
            so this page stays server-rendered and only ships JS for the
            interactive surface.
         ---------------------------------------------------------------- */}
        <ApiTester />
      </div>
    </main>
  );
}
