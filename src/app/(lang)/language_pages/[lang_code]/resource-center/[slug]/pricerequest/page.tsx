// Localized price-trend product "pricerequest" sub-page.
// Mirrors src/app/(site)/(public)/resource-center/[slug]/pricerequest/page.tsx
// but reads `lang_code` from params and passes it to the product-detail fetch
// so the API returns the correct localized payload.
//
// Always noindex + nofollow — same as the EN variant.
// Canonical: /{lang}/resource-center/{slug}/pricerequest (not the EN canonical).
import SubscribeContainer from "@/components/ui/sections/price-trend-products/subscribe/SubscribeContainer";
import { fetchPostServerPriceTrendsProductDetail } from "@/lib/price-trends/api.sever";
import {
  asStaticWords,
  normalizeLangCode,
  pathForPriceTrendProduct,
} from "@/lib/price-trends/lang";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";
import { seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
import { AxiosError } from "axios";
import { notFound } from "next/navigation";
import React from "react";
import { cache } from "react";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";

type LocalizedParams = Promise<{ lang_code: string; slug: string }>;

// ISR (2026-07-10 — Phase 4 localized-twin batch). Mirrors the EN
// resource-center/[slug]/pricerequest/page.tsx ISR config (config lives on the
// page — the parent [slug] gSP sits on its page.tsx, no layout, so it doesn't
// reach this child route). This localized route rendered fully DYNAMICALLY.
// `revalidate = 300` renders each (lang, slug) once, caches 5 min.
// CRASH-PREFLIGHT: data via axios (getLocalizedPriceTrendDetail, langCode arg)
// behind normalizeLangCode + notFound() guards, env baseUrl; no headers()/
// cookies()/getRootUrl() in any render path — so the cacheable render carries no
// DYNAMIC_SERVER_USAGE risk. Reversible — delete the two exports.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT without generateStaticParams.
// Returning `[]` prerenders ZERO (lang, slug) combos at build while flipping the
// segment into ISR mode: `dynamicParams` defaults to true, so the first hit for
// any lang/slug renders on-demand AND caches for `revalidate` seconds. The empty
// tuple covers the [lang_code] param above too. Mirrors the EN route's `() => []`.
export async function generateStaticParams() {
  return [];
}

// Deduplicates the fetch between generateMetadata and the page component
// within the same SSR pass (same pattern as EN pricerequest/page.tsx).
// Cache key = (slug, langCode).
const getLocalizedPriceTrendDetail = cache(
  async (slug: string, langCode: PriceTrendsLangCode) => {
    const apiBody = { url: slug };
    const response = await fetchPostServerPriceTrendsProductDetail(
      apiBody,
      undefined,
      langCode,
    );
    if (typeof response !== "object" || response?.statusCode !== 200) {
      return null;
    }
    return response.data;
  },
);

export async function generateMetadata({
  params,
}: {
  params: LocalizedParams;
}) {
  const { lang_code, slug } = await params;
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) return { robots: { index: false, follow: false } };

  let data;
  try {
    data = await getLocalizedPriceTrendDetail(slug, langCode);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!data) return { robots: { index: false, follow: false } };

  const { price_trend_seo_data: seoData } = data;
  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
      robots: { index: false, follow: false },
    };

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const parentCanonical = `${baseUrl}${pathForPriceTrendProduct(slug, langCode)}`;
  const pricerequestCanonical = `${parentCanonical}/pricerequest`;

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: { canonical: pricerequestCanonical },
    keywords: seoData.MetaKeywords,
    robots: { index: false, follow: false },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: pricerequestCanonical,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

async function LocalizedPriceTrendPriceRequest({
  params,
}: {
  params: LocalizedParams;
}) {
  const { lang_code, slug } = await params;

  const langCode = normalizeLangCode(lang_code);
  if (!langCode) notFound();

  let response;
  try {
    response = await getLocalizedPriceTrendDetail(slug, langCode);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(pathForPriceTrendProduct(slug, langCode, "pricerequest"));
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (
    response === null ||
    typeof response === "string" ||
    response instanceof Error ||
    response instanceof AxiosError
  ) {
    notFound();
  }

  // `static_words` (2026-08-19): the localized `product/price-trend` response
  // already carries every key this sub-page needs — the 4 SubscribeForm feature
  // bullets and the 3 SubscribeBenefits cards (verified live on EN + ES for
  // 1-3-butadiene-price-trends). Until now the page only threaded `langCode`
  // (for the breadcrumb / "Read More" hrefs) and left all copy hardcoded in
  // English. `asStaticWords` narrows the untyped API blob to the
  // PriceTrendsStaticKey-partial shape, returning `undefined` for anything that
  // isn't a plain object — so a malformed/missing field degrades to the
  // components' English fallbacks instead of throwing.
  const { price_trend_seo_data: seoData, static_words } = response;
  const staticWords = asStaticWords(static_words);

  return (
    <>
      <SubscribeContainer
        id={response?.ProductID || NaN}
        productName={response?.Name || slug.split("-").join(" ")}
        slug={slug}
        seoData={seoData}
        // Localized route only. The EN pricerequest page deliberately omits
        // this prop, so every consumer keeps its hardcoded English string via
        // the `||` fallback and English output stays byte-identical.
        staticWords={staticWords}
        // Localized route: pass the normalized lang code so the breadcrumb +
        // "Read More" links resolve to /{lang}/resource-center/{slug} instead
        // of the English path. (EN page omits this → links stay un-prefixed.)
        langCode={langCode}
      />
    </>
  );
}

export default LocalizedPriceTrendPriceRequest;
