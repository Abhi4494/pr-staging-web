// ============================================================================
// Localized MCR tab layout (mirror of /reports/[slug]/[tab]/layout.tsx).
//
// WHY THIS FILE EXISTS (2026-06-02):
//   The localized [tab] route's page.tsx is a "use client" component, which
//   cannot export generateMetadata. Without a server layout here, localized
//   tab routes (/{lang}/reports/{slug}/{toc|pricing-details|request-sample})
//   inherit their metadata from the [slug]/layout.tsx generateMetadata — whose
//   canonical is pathForReport(slug, langCode) = "/{lang}/reports/{slug}", i.e.
//   the bare SUMMARY URL with NO tab segment. Result: every tab page emitted a
//   canonical pointing at the summary page, and (because the [slug] layout
//   marks the summary indexable) the tab pages were indexable too.
//
//   This layout fixes both, mirroring the EN [tab]/layout.tsx:
//     - canonical now includes the tab segment, lang-prefixed
//     - robots: noindex, nofollow on every tab route (thin / duplicate content)
//
// CANONICAL SOURCE: built from pathForReport (the URL source of truth) rather
// than seoData.CanonicalUrl. The EN layout trusts the API canonical, but the
// backend emits a legacy `/es/report/{slug}` scheme for localized variants
// (lang BEFORE 'report', singular) — the same mismatch the [slug] layout's
// generateMetadata works around. pathForReport(slug, langCode, tab) composes
// the correct `/{lang}/reports/{slug}/{tab}` shape this tree actually serves.
//
// CWV: metadata-only (server) — no client JS, no layout/render change → CWV-
// neutral. SEO-only fix.
// ============================================================================
import { fetchMCRReportCommonDetails } from "@/lib/mcr/api";
import {
  normalizeLangCode,
  pathForReport,
  buildHreflangAlternates,
  type LanguageVersion,
} from "@/lib/mcr/lang";
import { Children } from "@/types";

interface Props {
  children: Children;
}

interface Params {
  params: Promise<{ lang_code: string; slug: string; tab: string }>;
}

// ISR (2026-07-10 — Phase 4 localized-twin batch). Mirrors the EN
// reports/[slug]/[tab]/layout.tsx ISR config. The `[tab]` segment adds a new
// dynamic param the parent [slug] layout's gSP doesn't cover, so this route
// rendered fully DYNAMICALLY. `revalidate = 300` caches each rendered tab 5 min.
// CRASH-PREFLIGHT: generateMetadata here fetches via axios
// (fetchMCRReportCommonDetails, langCode arg) behind normalizeLangCode; the tab
// page.tsx is a "use client" island; no headers()/cookies()/getRootUrl() in any
// render path — cacheable render carries no DYNAMIC_SERVER_USAGE risk.
// Reversible — delete the two exports.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[tab]` segment
// without generateStaticParams. Returning `[]` prerenders ZERO (lang, slug, tab)
// combos at build while flipping the segment into ISR mode: `dynamicParams`
// defaults to true, so the first hit renders on-demand AND caches for
// `revalidate` seconds. Mirrors the EN route's `() => []`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Params) {
  const { lang_code, slug, tab } = await params;

  // Defense-in-depth (same guard as the [slug] layout): rewrites already
  // enforce the lang regex, but a direct /language_pages hit with a bogus
  // segment normalizes to null → bail (no metadata override) rather than
  // emitting a canonical for a non-language URL.
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) return;

  const body = {
    url: slug,
  };
  // Existence gate, mirroring EN: if the report doesn't resolve, return nothing
  // so we don't emit a canonical for a 404-bound URL. Pass langCode so the
  // localized variant is the one checked.
  const response = await fetchMCRReportCommonDetails(body, undefined, langCode);
  const seoData = response?.data;
  if (!seoData) return;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  // OLD (EN): canonical: `${seoData.CanonicalUrl}/${tab}`
  //   — trusts the API canonical, which leaks the legacy /es/report/<slug>
  //   scheme for localized variants. We compose from pathForReport instead so
  //   the tab canonical matches the URL the user is actually on:
  //   `${baseUrl}/{lang}/reports/{slug}/{tab}`.
  const canonical = `${baseUrl}${pathForReport(slug, langCode, tab)}`;

  // hreflang alternates (2026-06-02): same language_versions[] the [slug]
  // layout folds into alternates.languages, but with THIS tab segment appended
  // to every per-language URL — so each tab page's hreflang set points at the
  // matching tab in every language (kept in lockstep with the tab canonical
  // above). Passing `tab` is the only difference from the [slug] layout's call.
  // Conditional spread → omit `languages` entirely when the API returned no
  // translations (matches the [slug] layout's "skip when empty" behavior).
  const hreflangLanguages = buildHreflangAlternates(
    seoData.language_versions as LanguageVersion[] | undefined,
    baseUrl,
    tab,
  );

  return {
    // Tab routes are thin variations of the summary page → keep them out of the
    // index (parity with the EN [tab] layout).
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical,
      ...(hreflangLanguages ? { languages: hreflangLanguages } : {}),
    },
  };
}

async function LocalizedTabLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default LocalizedTabLayout;
