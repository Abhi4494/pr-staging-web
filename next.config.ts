import type { NextConfig } from "next";
// Localized MCR routes (2026-05-26): the source-of-truth regex for accepted
// language codes lives in src/lib/mcr/lang.ts so the URL-segment validator
// (normalizeLangCode) and the rewrite pattern can never drift out of sync.
// Imported here because next.config.ts is a TypeScript module in Next 15
// and module resolution works fine for source files under src/.
import { MCR_LANG_REGEX_SOURCE } from "./src/lib/mcr/lang";
// IMPORTANT — next.config.ts may ONLY import language-regex sources from
// fully self-contained modules. The Next config transpiler resolves relative
// imports but NOT the `@/*` tsconfig path alias, so any module pulled in here
// must not (transitively) import via `@/...`. `src/lib/mcr/lang.ts` qualifies
// (zero `@/` imports). `src/lib/pcr/lang.ts` does NOT — it imports
// `@/lib/localization/utils|types`, which the config transpiler can't resolve
// (build error: "Cannot find module './src/lib/localization/utils'", 2026-06-08).
// PCR's and MCR's accepted-language lists are identical, so the cost-analysis
// rewrites below intentionally reuse MCR_LANG_REGEX_SOURCE. If the lists ever
// diverge, expose a self-contained PCR regex (no `@/` chain) rather than
// importing pcr/lang.ts here. See the localized cost-analysis rewrites below.

// ── User panel (React/Vite) served under THIS origin (2026-11-24) ─────────────
// Users stay on this site's address; the panel's routes are forwarded to the
// panel project, and its API calls to the Node API, so the login cookie belongs
// to this domain and the header (useAuth -> /api/auth) can see it.
//
//   LOCAL DEV   : set PANEL_DEV_URL (e.g. http://localhost:5173) in .env.local.
//                 Vite runs with base `/panel-assets/`, so pages are fetched
//                 under that prefix. API defaults to http://localhost:4000.
//   DEPLOYED    : forwards to PANEL_URL (default: the panel's Vercel project).
//                 Set PANEL_URL / PANEL_API_URL in the Vercel env to change them.
//                 Set PANEL_DISABLED=1 to turn the whole thing off.
const PANEL_DEV_URL = process.env.PANEL_DEV_URL;
const PANEL_URL = process.env.PANEL_URL || "https://user-panel-of-pr.vercel.app";
const PANEL_API_URL =
  process.env.PANEL_API_URL ||
  (PANEL_DEV_URL ? "http://localhost:4000" : "https://api.claight.net/procurement_resource_api");
const PANEL_ASSET_BASE = "/panel-assets"; // must match `base` in user-panel/client/vite.config.ts
const PANEL_SEGMENTS = ["account", "accounts", "dashboard", "costmodel", "price-trend-dashboard"];

const panelApiRewrites = [
  // Panel API + uploaded files -> the user-panel Node API
  { source: "/api/v1/user-panel/:path*", destination: `${PANEL_API_URL}/api/v1/user-panel/:path*` },
  // Checkout intents: reached same-origin so the panel's first-party login cookie (pr_access)
  // is sent along and the order can be tied to the buyer. Only used by the client when
  // NEXT_PUBLIC_CHECKOUT_API_BASE is set (staging); see src/lib/purchase/api.ts.
  { source: "/api/v1/report/mrr/generate-report-stripe-intent", destination: `${PANEL_API_URL}/api/v1/report/mrr/generate-report-stripe-intent` },
  { source: "/api/v1/report/pcr/generate-report-stripe-intent", destination: `${PANEL_API_URL}/api/v1/report/pcr/generate-report-stripe-intent` },
  { source: "/uploaded-files/:path*", destination: `${PANEL_API_URL}/uploaded-files/:path*` },
  { source: "/newsarticles/files/:path*", destination: `${PANEL_API_URL}/newsarticles/files/:path*` },
];

const panelRewrites = process.env.PANEL_DISABLED === "1"
  ? []
  : PANEL_DEV_URL
    ? [
        // Panel pages -> Vite's SPA fallback (index.html). Vite is in `base` mode,
        // so every request to it is prefixed with PANEL_ASSET_BASE.
        ...PANEL_SEGMENTS.flatMap((seg) => [
          { source: `/${seg}`, destination: `${PANEL_DEV_URL}${PANEL_ASSET_BASE}/${seg}` },
          { source: `/${seg}/:path*`, destination: `${PANEL_DEV_URL}${PANEL_ASSET_BASE}/${seg}/:path*` },
        ]),
        // Vite module/asset requests (/panel-assets/src/main.tsx, /@vite/client, ...)
        { source: `${PANEL_ASSET_BASE}/:path*`, destination: `${PANEL_DEV_URL}${PANEL_ASSET_BASE}/:path*` },
        ...panelApiRewrites,
      ]
    : [
        // Deployed panel: its own SPA fallback serves index.html for these paths.
        ...PANEL_SEGMENTS.flatMap((seg) => [
          { source: `/${seg}`, destination: `${PANEL_URL}/${seg}` },
          { source: `/${seg}/:path*`, destination: `${PANEL_URL}/${seg}/:path*` },
        ]),
        { source: `${PANEL_ASSET_BASE}/:path*`, destination: `${PANEL_URL}${PANEL_ASSET_BASE}/:path*` },
        ...panelApiRewrites,
      ];
// 2026-12-21: build stamp, evaluated when `next build` loads this config. Used for BOTH the fixed build id and the
// `x-build-id` response header, so any response can be traced to the build that rendered it (diagnosing RC pages that
// flip between old/new design across instances / stale caches). A response WITHOUT this header = rendered by a build
// older than this change. Header values are baked into routes-manifest at build time, so `next start` re-evaluating
// this file does not change them (verified: two `next start` instances of one build report the same id as .next/BUILD_ID).
const BUILD_STAMP = `b${Date.now().toString(36)}`;

const nextConfig: NextConfig = {
  // 2026-12-21: same value as the x-build-id header (Old: default random build id).
  generateBuildId: async () => BUILD_STAMP,

  // 2026-12-22: expose the same stamp to app code (inlined at build time, server + client) so /api/build-info can report it
  // (reliable per-instance check; the x-build-id header is lost on some responses). See dummy/docs/BUILD_ID_TRACE.md.
  env: { NEXT_PUBLIC_BUILD_ID: BUILD_STAMP },

  // Extend prerendering timeout from 60s to 120s for slow API responses during build
  staticPageGenerationTimeout: 120,

  // Force all user agents to receive blocking metadata
  htmlLimitedBots: /.*/,

  // Tree-shake large libraries — only bundle the exports actually used.
  // Native to Next.js (no install needed). Prevents lucide-react, nivo, d3
  // from shipping their full packages when only a few exports are imported.
  experimental: {
    optimizePackageImports: ["lucide-react", "@nivo/core", "@nivo/line", "d3"],

    // Build-worker memory guard (2026-08-25) — fixes intermittent
    // "Jest worker encountered 2 child process exceptions, exceeding retry limit".
    //
    // WHAT WAS HAPPENING: `next build` fans static page generation out across
    // jest-worker child processes. With this option off (the Next default),
    // `getNumberOfWorkers()` in next/dist/build/index.js falls straight through
    // to `experimental.cpus`, which itself defaults to `os.cpus().length - 1`
    // — 11 workers on this 12-core box. Each worker is a full Node process that
    // renders React pages AND makes live axios calls to the Node API, so 11 of
    // them in parallel is several GB of heap. On a 16 GB machine that is already
    // sitting at ~3 GB free, workers get OOM-killed the moment they spawn;
    // jest-worker retries twice, then throws the "exceeding retry limit" error.
    // It is intermittent precisely because it depends on what else is running.
    //
    // WHAT THIS DOES: switches worker count to the memory-aware formula
    //   max(min(cpus, floor(freemem / 1GB)), 4)
    // i.e. roughly one worker per GB of FREE memory, never fewer than 4 and
    // never more than the cpus default. On this machine (~3-4 GB free) that is
    // 4 workers instead of 11; on a well-resourced build box (Vercel, the
    // self-hosted prod builder) free memory is high so it still scales back up
    // to the full 11 and build time is unaffected.
    //
    // DO NOT also set `experimental.cpus` here: an explicit `cpus` value that
    // differs from the default is checked FIRST in getNumberOfWorkers() and
    // returns early, which would silently disable this adaptive behaviour and
    // hard-cap every machine — including CI — at that fixed number.
    //
    // CWV impact: NONE. This is build-time worker scheduling only — it changes
    // no emitted HTML, JS, CSS or cache header, so LCP/TTFB/FCP/CLS/INP/TTI are
    // all untouched. The only observable effect is build wall-clock on
    // memory-starved machines (slightly slower, but it completes instead of
    // crashing).
    memoryBasedWorkersCount: true,
    // [LCP LAB EXPERIMENT — Lever A `inlineCss` — REVERTED 2026-06-30 after A/B]
    // `experimental.inlineCss: true` was re-applied and A/B-tested (mobile
    // Lighthouse, median of 3, localhost prod build) against the JS-bundle
    // changes alone. It REGRESSED every paint metric on BOTH the homepage and
    // the resource-center slug:
    //   homepage  FCP +436ms · LCP +1581ms · TBT +941ms · perf −6
    //   RC slug   FCP +562ms · LCP  +512ms · TBT +836ms · perf −6  (CLS neutral)
    // Root cause (served-HTML inspection): inlineCss inlines ONLY static
    // (data-precedence="next") CSS — it embedded the ~278 KB Tailwind sheet into
    // a per-page <style> (HTML ~3x → ~828 KB), pushing FCP/LCP out — while the
    // CSS of next/dynamic-loaded components (data-precedence="dynamic") stayed
    // as render-blocking <link>s (4 on homepage, 3 on RC). Worst of both worlds.
    // Full writeup + raw JSON: dummy/lighthouse/AB-inlinecss-vs-jsonly-2026-06-30.md
    // This is the revert condition the Lever A commit (2bbbd7a) itself set.
    // To re-test, re-add `inlineCss: true` below.
    //   inlineCss: true,
  },

  // Remove console.log statements in production builds.
  // Reduces bundle size slightly and prevents debug info leaking to users.
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Enable gzip/brotli compression for all responses
  compress: true,

  // Remove X-Powered-By: Next.js header (security — don't reveal tech stack)
  poweredByHeader: false,

  // Self-hosted prod deploy mitigation (2026-07-07): prod runs `next start`
  // under PM2, serving compiled artifacts straight out of `.next/`. By default
  // `next build` WIPES `.next/` at the very START of a build — which yanks the
  // chunks/manifests out from under the still-running server, so the live URL
  // 500s ("Application error" / ChunkLoadError across routes) for the entire
  // build and only recovers after a manual `pm2 restart`.
  //
  // `cleanDistDir: false` stops that pre-build wipe: the new hashed chunks are
  // written ALONGSIDE the old ones, so the live server keeps finding the files
  // it's already serving for most of the build → the outage collapses from
  // "down for the whole build" to a brief blip when BUILD_ID / *-manifest.json
  // are overwritten near the end.
  //
  // LIMITS (why this is a mitigation, not the cure):
  //   - BUILD_ID + manifests are still overwritten in place → a few-second
  //     window can still error; a `pm2 reload` after build is still advisable.
  //   - `.next/` now accumulates stale chunks across builds → clean it
  //     periodically (delete `.next` + full rebuild during a maintenance slot).
  // The real zero-downtime fix is deploy-side: build into a fresh release
  // folder, atomically swap a symlink, then `pm2 reload`. See handover notes.
  // Default was `true` (implicit) — Next wipes .next before each build.
  cleanDistDir: false,

  images: {
    // AVIF is ~50% smaller than WebP. Browsers that support AVIF get smaller images.
    // Falls back to WebP for older browsers automatically.
    formats: ["image/webp"],

    // Cache optimized images for 1 year (31536000 seconds).
    // Default is 60 seconds — meaning images are re-optimized every minute.
    // Since our images rarely change, 1 year cache saves CPU and improves TTFB.
    minimumCacheTTL: 31536000,

    // 2026-08-26 — migrated off `images.domains`, which Next 15 logs on every
    // boot as: `⚠ The "images.domains" configuration is deprecated. Please use
    // "images.remotePatterns" configuration instead.` (seen in the PM2 error
    // log). `domains` is protocol-agnostic, so each host is ported WITHOUT a
    // `protocol` key — in remotePatterns `protocol` is optional and an omitted
    // one matches http AND https, keeping the allow-list byte-for-byte as
    // permissive as it was. Adding a protocol here would silently start
    // rejecting the other scheme.
    //
    // OLD (preserved per repo rule "never delete old code"):
    //   domains: [
    //     "api.claight.net",
    //     "adminportal.procurementresource.com",
    //     "adminportal-new.procurementresource.com",
    //     "www.procurementresource.com",
    //     "localhost",
    //   ],
    remotePatterns: [
      // Pre-existing entry — kept exactly as it was (apex domain, https only).
      {
        protocol: "https",
        hostname: "procurementresource.com",
      },
      // ── Ported from `domains` ────────────────────────────────────────────
      { hostname: "api.claight.net" },
      { hostname: "adminportal.procurementresource.com" },
      // The admin portal that serves every news/blog banner image. NOTE: this
      // host is also the one throwing `upstream image response timed out` in
      // prod — that is an ORIGIN latency problem (Next's image optimiser gives
      // an upstream 7s and it is not configurable), not an allow-list problem,
      // so it is unaffected by this migration.
      { hostname: "adminportal-new.procurementresource.com" },
      { hostname: "www.procurementresource.com" },
      { hostname: "localhost" },
    ],

    // Custom device sizes to match actual carousel display sizes
    // 384 = mobile carousel, 768 = 384×2 for Retina, 430 = desktop carousel
    deviceSizes: [384, 430, 640, 750, 768, 828, 1080, 1200, 1920, 2048, 3840],
    // W3C: Next builds srcset widths from [...imageSizes, ...deviceSizes] with
    // NO de-duplication, so 384 and 430 (present in BOTH lists) were emitted
    // twice per srcset ("Width for image … is identical to width for image …").
    // They stay available via deviceSizes, so the union of generated widths —
    // and therefore every /_next/image URL and its cache entry — is unchanged.
    // OLD (preserved per repo rule "never delete old code"):
    //   imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 430],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Cache headers for static assets
  async headers() {
    return [
      {
        // 2026-12-21: build traceability header on every response (see BUILD_STAMP at top of file).
        source: "/:path*",
        headers: [{ key: "x-build-id", value: BUILD_STAMP }],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|gif|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // Localized MCR routes (restructure 2026-05-29) — public-facing URLs hit
  // `/{lang}/reports/{slug}` (lang code at ROOT) but are served by the
  // parallel tree at `/language_pages/{lang}/reports/{slug}`. The internal
  // folder mirrors the public path (literal `reports` kept) so the rewrite is
  // a near 1:1 segment map. The regex is generated from the MCRLangCode union
  // (see src/lib/mcr/lang.ts) so adding a new language updates rewrites + URL
  // builder in one place.
  //
  // The `:lang` regex constraint is load-bearing — it:
  //   - excludes EN (not in MCR_NON_EN_LANG_CODES), so `/en/reports/{slug}`
  //     never shadows the un-prefixed EN tree at `/reports/[slug]`;
  //   - prevents any arbitrary `/{first-seg}/reports/{slug}` URL from matching
  //     the rewrite and hitting the localized API path.
  //
  // CWV impact: rewrites are resolved inside Next.js (not a network hop) so
  // no TTFB/LCP penalty. EN traffic never matches the regex → existing routes
  // are completely unaffected.
  async rewrites() {
    // beforeFiles so the panel proxy wins over the `[page]` catch-all route.
    // Everything else stays exactly as before (afterFiles == the old array form).
    return { beforeFiles: panelRewrites, afterFiles: [
      // OLD (commented per memory rule — lang AFTER 'reports', served by /lreports):
      //   { source: `/reports/:lang(${MCR_LANG_REGEX_SOURCE})/:slug`,      destination: "/lreports/:lang/:slug" },
      //   { source: `/reports/:lang(${MCR_LANG_REGEX_SOURCE})/:slug/:tab`, destination: "/lreports/:lang/:slug/:tab" },
      {
        // /ar/reports/coal-report  →  /language_pages/ar/reports/coal-report (summary)
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/reports/:slug`,
        destination: "/language_pages/:lang/reports/:slug",
      },
      {
        // /ar/reports/coal-report/toc  →  /language_pages/ar/reports/coal-report/toc
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/reports/:slug/:tab`,
        destination: "/language_pages/:lang/reports/:slug/:tab",
      },
      {
        // /ar/cost-analysis/coal-report  →  /language_pages/ar/cost-analysis/coal-report (summary)
        // Reuses MCR_LANG_REGEX_SOURCE — PCR's accepted-language list is
        // identical, and pcr/lang.ts can't be imported here (see top-of-file
        // note on the `@/` alias / config-transpiler constraint).
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/cost-analysis/:slug`,
        destination: "/language_pages/:lang/cost-analysis/:slug",
      },
      {
        // /ar/cost-analysis/coal-report/toc  →  /language_pages/ar/cost-analysis/coal-report/toc
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/cost-analysis/:slug/:tab`,
        destination: "/language_pages/:lang/cost-analysis/:slug/:tab",
      },
      // Localized PRICE-TREND-PRODUCT routes (2026-06-09).
      // Public URL: /{lang}/resource-center/{slug} (slug carries "-price-trends" suffix).
      // Reuses MCR_LANG_REGEX_SOURCE — accepted-language lists are identical, and
      // price-trends/lang.ts can't be imported here (config transpiler can't resolve @/ alias).
      // Destination folders don't exist yet (infra-only); rewrites are inert until the
      // localized page.tsx/layout.tsx land.
      {
        // /ar/resource-center/aluminum-price-trends
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/resource-center/:slug`,
        destination: "/language_pages/:lang/resource-center/:slug",
      },
      {
        // /ar/resource-center/aluminum-price-trends/pricerequest
        // Static sub-route only (mirrors EN /resource-center/[slug]/pricerequest —
        // no dynamic [tab] here, unlike cost-analysis).
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/resource-center/:slug/pricerequest`,
        destination: "/language_pages/:lang/resource-center/:slug/pricerequest",
      },
      // Localized PCR-PRODUCT routes (2026-06-10 — lang-conversion wired live).
      // Public URL: /{lang}/production-cost-report-store/{slug}. Reuses
      // MCR_LANG_REGEX_SOURCE — accepted-language lists are identical, and
      // pcr/lang.ts can't be imported here (config transpiler can't resolve the
      // @/ alias). Mirrors the resource-center treatment: a static
      // `request-sample` sub-route only (matches the EN
      // production-cost-report-store/[slug]/request-sample folder), NOT a
      // dynamic [tab] — so the rewrite can never resolve to a non-existent
      // localized tab folder.
      {
        // /ar/production-cost-report-store/plasterboard-liner
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/production-cost-report-store/:slug`,
        destination: "/language_pages/:lang/production-cost-report-store/:slug",
      },
      {
        // /ar/production-cost-report-store/plasterboard-liner/request-sample
        source: `/:lang(${MCR_LANG_REGEX_SOURCE})/production-cost-report-store/:slug/request-sample`,
        destination:
          "/language_pages/:lang/production-cost-report-store/:slug/request-sample",
      },
    ] };
  },

  async redirects() {
    return [
      {
        source: "/reports/:slug/:tab(request-customization|ask-an-analyst)",
        destination: "/reports/:slug/request-sample",
        permanent: true,
      },
      {
        source:
          "/production-cost-report-store/:slug/:tab(request-customization|ask-an-analyst|enquiry-before-buying)",
        destination: "/production-cost-report-store/:slug/request-sample",
        permanent: true,
      },
      {
        source: "/should-cost-model",
        destination: "/digital-should-cost-model",
        permanent: true,
      },

      // ── Press Releases retired from the site (2026-08-26) ───────────────
      // The "Press Releases" entry was commented out of the footer's "Useful
      // Links" column (src/components/ui/pr_footer/index.tsx) because the
      // section is not wanted for now. Removing the nav entry alone would
      // leave the URLs live and reachable — from Google's index, from old
      // backlinks, from the backend-generated sitemap and from anywhere the
      // slug was shared — so every press-release URL is sent to the homepage
      // here instead.
      //
      // COVERAGE:
      //   /pressreleases            → the listing page
      //   /pressreleases/<slug>     → every detail page
      //   /pressreleases/<a>/<b>/…  → any deeper/legacy shape (`*` = greedy)
      // `:slug*` on its own would NOT match the bare `/pressreleases`, hence
      // the two separate rules.
      //
      // WHY 307 (permanent: false) AND NOT 308:
      //   This is a "for now" removal, not a deletion — the pages, the
      //   components (src/components/ui/sections/press-release{,-detail}/)
      //   and the API module all stay on disk untouched, so the section can
      //   be switched back on by deleting these two rules. A 308/301 is
      //   cached by browsers indefinitely and treated by Google as a
      //   permanent URL change, which would be painful to undo. A 307 keeps
      //   the door open. Flip `permanent` to true only once the removal is
      //   confirmed final and the URLs should drop out of the index.
      //
      // NOTE — next.config redirects are evaluated BEFORE src/middleware.ts,
      // so these URLs never pay the backend redirect-lookup, and the two
      // route files under src/app/(site)/(public)/pressreleases/ simply
      // become unreachable (they are kept as the rollback path, per the repo
      // "never delete old code" rule).
      //
      // NOT COVERED HERE: the sitemap XML is generated by the backend admin
      // and proxied through src/app/(site)/(public)/[page]/route.ts — the
      // press-release entries have to be dropped there by the backend/SEO
      // side; until then crawlers will hit these 307s.
      //
      // CWV impact: NONE for real users — the redirect only fires on URLs
      // that are no longer linked anywhere on the site. LCP/TTFB/FCP/CLS/
      // INP/TTI on every live route are untouched (no HTML, JS, CSS or cache
      // header changes).
      {
        source: "/pressreleases",
        destination: "/",
        permanent: false,
      },
      {
        source: "/pressreleases/:slug*",
        destination: "/",
        permanent: false,
      },

      // ── /dpw → claight.com (2026-12-02) ─────────────────────────────────
      // The /dpw landing page now lives on claight.com. Hardcoded here (not in
      // the admin-panel redirect table) because on production the admin-panel
      // entry `https://www.procurementresource.com/dpw` →
      // `https://claight.com/reach-out-to-us` was answered with a 301 to
      // https://www.procurementresource.com/reach-out-to-us (404), even though
      // the live API returns the correct NewUrl and the same middleware code
      // redirects correctly on Vercel — the bad hop is outside this repo
      // (Cloudflare / IIS / prod build; see dummy/dpw-redirect/). next.config
      // redirects run BEFORE src/middleware.ts, so this wins regardless.
      // EXACT match only: `/dpw-2026-procurement-resource-claight` (campaign
      // page) is a different path and is NOT affected.
      // 307 (permanent: false) on purpose — "for now"; flip to true only when
      // the move is confirmed final. To bring the page back, delete this rule
      // (the route files under (site)/(dpw)/dpw/ are untouched).
      // CWV impact: NONE — only /dpw itself is affected.
      {
        source: "/dpw",
        destination: "https://claight.com/reach-out-to-us",
        permanent: false,
      },
    ];
  },

  // Disable canvas on server to prevent PDF.js SSR errors
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias.canvas = false;
    }
    return config;
  },
};

export default nextConfig;
