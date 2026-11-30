import { fetchMCRReportCommonDetails } from "@/lib/mcr/api";
import { buildHreflangAlternates, type LanguageVersion } from "@/lib/mcr/lang";
import { Children } from "@/types";

// ISR (2026-07-10 — Phase 2 request-sample batch). The MCR report tab routes
// (/reports/<slug>/toc | /pricing-details | /request-sample) were rendering
// fully DYNAMICALLY. The parent /reports/[slug]/layout.tsx is already ISR
// (revalidate = 300 + generateStaticParams = () => []), but that config does
// NOT reach this segment: `[tab]` introduces a SECOND dynamic param, and
// generateStaticParams does not cascade — each dynamic segment level needs its
// own to be static-generable. So without the two exports below this `[tab]`
// route stayed `ƒ (Dynamic)` and re-rendered on every hit. `revalidate = 300`
// caches each rendered tab for 5 min (matches the parent + homepage).
// CRASH-PREFLIGHT: generateMetadata here fetches via axios
// (fetchMCRReportCommonDetails) only — no headers()/cookies()/getRootUrl() —
// so this render is legally cacheable (no DYNAMIC_SERVER_USAGE risk). The tab
// page.tsx is a "use client" island (segment config is server-only, ignored
// there). Reversible — delete the two exports to return to dynamic SSR.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is inert on a dynamic `[tab]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO tab combinations at
// build (build stays fast) while flipping the segment into ISR mode —
// `dynamicParams` defaults to true, so the first hit for any slug/tab renders
// on-demand AND caches for `revalidate` seconds. Mirrors the parent layout's
// own `() => []`.
export async function generateStaticParams() {
  return [];
}

interface Props {
  children: Children;
}

interface Params {
  params: Promise<{ slug: string; tab: string }>;
}

export async function generateMetadata({ params }: Params) {
  const { slug, tab } = await params;

  const body = {
    url: slug,
  };
  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchMCRReportCommonDetails(body);

  // const { price_trend_seo_data: seoData } = response.data;
  // Crash-hardening (2026-07-29): `fetchMCRReportCommonDetails` returns `null`
  // on any non-200 / network error (incl. the backend's 404 for an unknown
  // slug), so `response.data` on a bad `/reports/<slug>/<tab>` URL threw an
  // uncaught TypeError here → hard 500 in generateMetadata. Optional-chain it
  // (mirrors the parent [slug]/layout metadata guard and the localized [tab]
  // twin); the `if (!seoData) return;` below then absorbs the null cleanly.
  const seoData = response?.data;
  if (!seoData) return;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  // hreflang alternates (2026-06-02): same language_versions[] the [slug]
  // layout folds into alternates.languages, but with THIS tab appended to every
  // per-language URL so each tab page's hreflang set points at the matching tab
  // in every language (in lockstep with the tab canonical). buildHreflangAlternates
  // composes via pathForReport → EN variants get `/reports/{slug}/{tab}`, non-EN
  // get `/{lang}/reports/{slug}/{tab}`. Conditional spread → omit `languages`
  // entirely when the API returned no translations ("skip when empty", matching
  // the [slug] layout).
  const hreflangLanguages = buildHreflangAlternates(
    seoData.language_versions as LanguageVersion[] | undefined,
    baseUrl,
    tab,
  );

  return {
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical: `${seoData.CanonicalUrl}/${tab}`,
      // OLD (preserved per memory rule): alternates had only `canonical`.
      ...(hreflangLanguages ? { languages: hreflangLanguages } : {}),
    },
  };
}

async function TabLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default TabLayout;
