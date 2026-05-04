// =========================================================================
// /admin/revalidate — manual cache-bust hub for the V2 site.
// =========================================================================
//
// Why this page exists (2026-04-28):
//   The site uses `unstable_cache` (via createCachedHandler) on most
//   API handlers, with TTLs ranging from 5 minutes (authors) to 1 hour
//   (homepage / SEO data). Editorial / QA / ops occasionally need to
//   bypass those TTLs — bio updates, SEO copy fixes, etc.
//
//   This page is a HUB: each cache group gets its own section with a
//   button that POSTs to a dedicated `/api/revalidate/<group>` route.
//
//   v1 (today): only the Author Module is wired up here. As more
//   surfaces gain revalidate routes (reports, SEO, homepage, etc.),
//   add a new <section> below — the existing Author section is the
//   template.
//
// Why "/admin/revalidate" (not "/admin/revalidate-authors"):
//   Avoids URL churn as we add more revalidate sections. Renaming
//   bookmarked admin URLs is a soft cost we can dodge by picking a
//   generic name now.
//
// Auth posture:
//   No auth gate today. Production rollout MUST add middleware-level
//   protection (cookie + role check, IP allowlist, or shared secret).
//   See the TODO(security) block in
//   `src/app/api/revalidate/authors/route.ts` for the gating plan.
//
// SEO:
//   `robots: noindex, nofollow` so this never gets indexed. No JSON-LD,
//   no canonical — admin tool, not content.

import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import RevalidateAuthorsButton from "@/components/admin/RevalidateAuthorsButton";

export const metadata: Metadata = {
  title: "Revalidate Caches — Admin",
  description: "Manually invalidate cached data across the site.",
  robots: {
    index: false,
    follow: false,
  },
};

// =========================================================================
// Host gate — only render on localhost or *.vercel.app.
// =========================================================================
//
// Why this gate exists (2026-04-28):
//   The page exposes a button that bumps `revalidateTag()` for the
//   author module — anyone who finds the URL in production could clear
//   our caches at will (mild DoS, fresh-cache-cost increase). Until a
//   real auth gate ships, restrict the page to environments where we
//   accept the risk:
//     - localhost           → local dev
//     - *.vercel.app        → Vercel preview deployments (per-PR URLs)
//   On the public production hostname (procurementresource.com), the
//   page returns a styled 404 just like any unmatched route.
//
// Why host-based, not env-based:
//   Vercel preview builds run with `NODE_ENV=production`, so a
//   NODE_ENV check would also lock previews out. Vercel's own
//   `VERCEL_ENV=preview` works but doesn't cover localhost. Reading
//   the request `host` header covers both with one rule.
//
// Implementation:
//   `headers()` is async in Next.js 15 — must be awaited. Returns the
//   incoming request's headers; `host` is set by Next.js's dev server
//   AND by Vercel's edge. Reverse-proxy deployments (where host might
//   be rewritten) should switch this to `x-forwarded-host` if needed.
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

// Server component shell. Each interactive button lives in its own
// client component so we only ship JS for the leaves, keeping the
// hub itself static-renderable.
export default async function RevalidateAdminPage() {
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
      <div className="max-w-3xl mx-auto">
        {/* ----------------------------------------------------------------
            Page header — applies to the whole hub. Brief explanation +
            shared posture (no auth today, etc.) so visitors immediately
            understand the scope.
         ---------------------------------------------------------------- */}
        <header className="mb-8">
          <h1 className="font-heading text-3xl font-medium text-[#101828] mb-2">
            Revalidate Caches
          </h1>
          <p className="text-base text-[#4A5565] leading-7">
            Force a cache refresh for one of the cache groups below. The
            next request to a corresponding surface will skip the cache
            and re-fetch from the backend.
          </p>
        </header>

        {/* ----------------------------------------------------------------
            Section: Author Module
            ----------------------------------------------------------------
            Tags revalidated:
              - author-details        (/author/[slug])
              - mcr-report-authors    (MCR report cards)
              - pcr-report-authors    (PCR report cards)
            API: POST /api/revalidate/authors
         ---------------------------------------------------------------- */}
        <section className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
          <h2 className="font-heading text-2xl font-medium text-[#101828] mb-2">
            Author Module
          </h2>
          <p className="text-base text-[#4A5565] leading-7 mb-4">
            Clears author bios, profile photos, and the report-author
            mappings shown on MCR and PCR cards. Use after editorial
            pushes a bio update and cannot wait the 5-minute TTL.
          </p>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="font-heading text-base font-medium text-[#101828] mb-2">
              Cache tags
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#4A5565]">
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  author-details
                </code>{" "}
                — /author/[slug] detail pages
              </li>
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  mcr-report-authors
                </code>{" "}
                — author cards on MCR report pages
              </li>
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  pcr-report-authors
                </code>{" "}
                — author cards on PCR report pages
              </li>
            </ul>
          </div>

          <RevalidateAuthorsButton />
        </section>

        {/* ----------------------------------------------------------------
            FUTURE SECTIONS go here — copy the Author Module <section>
            above as a template. Each new group needs:
              1. POST /api/revalidate/<group>/route.ts
              2. <Group>RevalidateButton client component
              3. A section here with title, description, tag list, button
            Examples we may add:
              - Homepage (homepage banner + counters)
              - SEO data (per-route SEO envelopes)
              - Reports listing pages (MCR / PCR index)
              - Price trends
         ---------------------------------------------------------------- */}
      </div>
    </main>
  );
}
