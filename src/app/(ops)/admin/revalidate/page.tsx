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
import RevalidateRobotsButton from "@/components/admin/RevalidateRobotsButton";
import RevalidateHeadScriptButton from "@/components/admin/RevalidateHeadScriptButton";
import RevalidatePathTool from "@/components/admin/RevalidatePathTool";
import RevalidateRDGroupButton from "@/components/admin/RevalidateRDGroupButton";
import RevalidateRedirectsButton from "@/components/admin/RevalidateRedirectsButton";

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
            Section: Revalidate ANY page by path  (revalidatePath)
            ----------------------------------------------------------------
            The most general tool here, and the one to reach for first when
            a page is "stuck" rendering without data. The ~57 plain-axios
            read APIs in src/lib have NO cache tag — the only way to refresh
            their data is to revalidate the PAGE they render on. Paste the
            stuck page's exact path (or click a preset) and the next request
            regenerates it from the backend for all users.
            API: POST /api/revalidate/path  { path, type? }
            Why this sits ABOVE the tag sections:
              Tag busts (Author / Head Scripts) are narrow, specialist
              tools. Path revalidation is the broad "heal a stuck page"
              workhorse — most incidents are solved here, so it leads.
         ---------------------------------------------------------------- */}
        <section className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
          <h2 className="font-heading text-2xl font-medium text-[#101828] mb-2">
            Revalidate a Page (by path)
          </h2>
          <p className="text-base text-[#4A5565] leading-7 mb-4">
            Force a single page to drop its cached render. Use this when a
            page got cached without its data (e.g. a backend API hiccupped
            while the page regenerated) and is now serving that empty
            version to everyone. The next visit re-fetches from the backend
            and re-caches the good version for all users.
          </p>

          <RevalidatePathTool />
        </section>

        {/* ----------------------------------------------------------------
            Section: RD Pages (whole template)  (revalidatePath + type:"page")
            ----------------------------------------------------------------
            Sits directly under the per-path tool because it uses the SAME
            primitive (revalidatePath via /api/revalidate/path) — but in its
            template-wide form: each button POSTs the dynamic-route literal
            (e.g. "/reports/[slug]") with `type: "page"`, which busts EVERY
            slug of that route in one call instead of one concrete URL.
            Why a dedicated section (not just chips on the path tool):
              The path tool's free-text box deliberately omits the `type`
              field (typing "/reports/[slug]" there is a silent no-op). The
              template-wide bust is a broader-blast action (re-gens up to
              hundreds of pages on next visit), so it gets fixed, clearly
              labeled buttons — no way to fat-finger the wrong template.
            Routes covered: the 4 RD detail templates (reports,
              cost-analysis, production-cost-report-store, resource-center),
              all on `export const revalidate = 300`.
            API: POST /api/revalidate/path  { path: "/<route>/[slug]", type: "page" }
         ---------------------------------------------------------------- */}
        <section className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
          <h2 className="font-heading text-2xl font-medium text-[#101828] mb-2">
            RD Pages (whole template)
          </h2>
          <p className="text-base text-[#4A5565] leading-7 mb-4">
            Bust <strong>every</strong> slug of an RD detail route in one
            click — use after a SEO/editorial push that touched many pages of
            the same type and you cannot wait the 5-minute (300s) TTL per
            page. Each page re-renders from the backend on its next visit.
            For a single stuck page, use the per-path tool above instead.
          </p>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="font-heading text-base font-medium text-[#101828] mb-2">
              Templates
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#4A5565]">
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  /reports/[slug]
                </code>{" "}
                — all MCR report detail pages
              </li>
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  /cost-analysis/[slug]
                </code>{" "}
                — all cost-analysis detail pages
              </li>
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  /production-cost-report-store/[slug]
                </code>{" "}
                — all PCR store detail pages
              </li>
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  /resource-center/[slug]
                </code>{" "}
                — all resource-center detail pages
              </li>
            </ul>
          </div>

          <RevalidateRDGroupButton />
        </section>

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
            Section: Robots.txt
            ----------------------------------------------------------------
            Path revalidated:
              - /robots.txt   (route handler reads admin RobotFile URL +
                               fetches the file content from the admin
                               base URL on each render)
            API: POST /api/revalidate/robots
            Why separate from Author Module:
              Different revalidation primitive — robots.txt uses
              revalidatePath (the route doesn't sit on a tagged
              unstable_cache like the author endpoints do).
         ---------------------------------------------------------------- */}
        <section className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
          <h2 className="font-heading text-2xl font-medium text-[#101828] mb-2">
            Robots.txt
          </h2>
          <p className="text-base text-[#4A5565] leading-7 mb-4">
            Re-fetches the robots.txt body from the admin panel
            (RobotFile URL → file content). Use after SEO updates the
            robots.txt file in the admin panel and the change needs to
            go live immediately rather than waiting for the next
            natural cache cycle.
          </p>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="font-heading text-base font-medium text-[#101828] mb-2">
              Path
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#4A5565]">
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  /robots.txt
                </code>{" "}
                — site-wide crawler directives + sitemap pointer
              </li>
            </ul>
          </div>

          <RevalidateRobotsButton />
        </section>

        {/* ----------------------------------------------------------------
            Section: Head Scripts (GTM, Clarity, webmaster tags)
            ----------------------------------------------------------------
            Tag revalidated:
              - head-script   (set on the fetch inside
                               fetchHeadScriptCached() in
                               src/lib/common/api.cached.ts, ISR
                               TTL: 24h / 86400s)
            API: POST /api/revalidate/head-script
            Surfaces affected:
              - (site) root layout — analytics + webmaster <script>
                tags injected near </body>
              - (ops) layout — same envelope reused
              - global-error.tsx — error fallback that still loads
                head scripts for tracking
            NOT affected:
              - /robots.txt — that route uses the axios-based
                fetchHeadScript() in src/lib/seo-data/api.ts, which
                bypasses Next.js's data cache entirely. Bust it via
                the Robots.txt section above instead.
         ---------------------------------------------------------------- */}
        <section className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
          <h2 className="font-heading text-2xl font-medium text-[#101828] mb-2">
            Head Scripts
          </h2>
          <p className="text-base text-[#4A5565] leading-7 mb-4">
            Clears the cached analytics/SEO head-script payload (GTM
            container, Clarity ID, webmaster verification tags,
            RobotFile URL, etc.) read by{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
              fetchHeadScriptCached()
            </code>
            . Use after SEO/marketing pushes a script change in the
            admin panel and cannot wait the 24-hour TTL.
          </p>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="font-heading text-base font-medium text-[#101828] mb-2">
              Cache tag
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#4A5565]">
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  head-script
                </code>{" "}
                — site + ops layout head/end-of-body scripts
              </li>
            </ul>
          </div>

          <RevalidateHeadScriptButton />
        </section>

        {/* ----------------------------------------------------------------
            Section: Redirect Cache (middleware)
            ----------------------------------------------------------------
            Clears the in-memory redirect-lookup cache in src/middleware.ts —
            the cache that removed the site-wide ~1.3–3s TTFB tax (the
            middleware used to call master/get-redirect-url on EVERY request,
            including ISR cache hits). Each URL's redirect result (hit OR the
            common "no redirect" miss) is cached for 30 min. Use this after
            editing a redirect in the admin panel so the change goes live
            immediately instead of waiting out the TTL.

            Unlike the sections above, this does NOT hit a route handler —
            GET /api/revalidate/redirects is intercepted by middleware itself,
            because the Edge-runtime cache can't be cleared from a Node route.

            Multi-worker prod caveat: an HTTP bust reaches ONE worker; the
            others self-heal at the 30-min TTL. On a single `next start`
            process (the assumed prod setup) one click clears everything.
            API: GET /api/revalidate/redirects  (handled in src/middleware.ts)
         ---------------------------------------------------------------- */}
        <section className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
          <h2 className="font-heading text-2xl font-medium text-[#101828] mb-2">
            Redirect Cache (middleware)
          </h2>
          <p className="text-base text-[#4A5565] leading-7 mb-4">
            Clears the middleware&apos;s cached legacy-URL redirect lookups.
            Use after adding or changing a redirect in the admin panel and you
            cannot wait the 30-minute cache TTL for it to take effect.
          </p>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="font-heading text-base font-medium text-[#101828] mb-2">
              What it clears
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#4A5565]">
              <li>
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  master/get-redirect-url
                </code>{" "}
                results cached in middleware (both real redirects and the
                &quot;no redirect&quot; negative cache)
              </li>
            </ul>
          </div>

          <RevalidateRedirectsButton />
        </section>

        {/* ----------------------------------------------------------------
            FUTURE SECTIONS go here — copy the Author Module <section>
            above as a template. Each new group needs:
              1. POST /api/revalidate/<group>/route.ts
              2. <Group>RevalidateButton client component
              3. A section here with title, description, tag list, button
            Examples we may add:
              - Categories (fetchCategoriesCached, 1h TTL)
              - Counter values (fetchCounterValuesCached, 1h TTL)
              - Reports listing pages (MCR / PCR index)
              - Price trends
         ---------------------------------------------------------------- */}
      </div>
    </main>
  );
}
