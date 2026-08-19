/**
 * /dpw — standalone marketing page ("Procurement Resource | Claight —
 * Procurement Intelligence, Decoded"), built 1:1 from the Figma file
 * "Latest materials" (screenshot evidence: dummy/dpw-figma/tile-01..15).
 *
 * Surface notes:
 *   - Lives in the (dpw) route group → its own header/footer, no PR chrome
 *     (same pattern as (websearch)).
 *   - ALL page content is static (src of truth: _components/content.ts) →
 *     the route is fully static at build time (best-possible TTFB/LCP
 *     posture; text-based LCP, zero CLS sources, no images). Both forms
 *     POST client-side to the dedicated DPW lead endpoint
 *     (admin/auth/store-contact-dpw — see src/lib/dpw/api.ts), which
 *     replaced the temporary contact-us target on 2026-08-18.
 *   - Client JS: DpwHeader (mobile menu), DpwAutoContactModal (Contact Us
 *     modal auto-opened on every load/refresh — QR landing behaviour) and
 *     the two FormProviderV2 forms — everything else is server-rendered.
 *
 * SEO (2026-08-18): metadata is now sourced from the SAME admin-panel
 * endpoint every other static page uses (master/get-static-page-seo-details
 * via pageSeoData), with a hardcoded fallback baked in below.
 *
 * IMPORTANT — the admin panel has NO row for slug "dpw" yet. Verified
 * against both API tiers on 2026-08-18: dev AND live both answer
 *   {"statusCode":500,"message":"No data found of  Seo Details of static page"}
 * which pageSeoData() maps to `null`. So the fallback branch is the one
 * that runs in production TODAY; the API branch is dormant wiring that
 * lights up by itself the moment the row is published — no code change.
 */
import type { Metadata } from "next";
// Cached (React cache()) wrapper over master/get-static-page-seo-details.
// Returns null on ANY failure — network error, non-200 statusCode, or an
// empty data object — so a missing row can never throw here.
import { pageSeoData } from "@/utils/api.helpers";
// Site-wide OG/Twitter share image (pr-logo.webp, 1200x630).
import { seoImage, seoImageObj } from "@/utils/helpers";
import DpwHeader from "./_components/DpwHeader";
// Auto-open Contact Us modal — greets the visitor on EVERY load/refresh
// (QR-scan landing behaviour, like napes; 2026-08-18 brief).
import DpwAutoContactModal from "./_components/DpwAutoContactModal";
import DpwHero from "./_components/DpwHero";
import WhyChooseUs from "./_components/WhyChooseUs";
import FlagshipSolutions from "./_components/FlagshipSolutions";
import DigitalSolutions from "./_components/DigitalSolutions";
import PlatformsSection from "./_components/PlatformsSection";
import AiEngineSection from "./_components/AiEngineSection";
import TestimonialBand from "./_components/TestimonialBand";
import DpwFooter from "./_components/DpwFooter";
// Ref-based smooth in-page navigation (2026-08-18 brief) — provider owns a
// registry of section refs; header nav + hero CTAs scroll via
// scrollIntoView({ behavior: "smooth" }) instead of #hash anchor jumps.
import {
  DpwScrollProvider,
  DpwSectionAnchor,
} from "./_components/DpwScrollNav";

/**
 * ISR — REQUIRED, not optional, now that metadata comes from the API.
 *
 * pageSeoData uses axios, not Next's instrumented fetch(), so Next does NOT
 * treat it as a dynamic data source: the route stays STATIC and the API
 * answer is baked in at BUILD time. Without a `revalidate` the "no data →
 * fallback" result would be frozen into the HTML forever, and publishing
 * the admin row later would silently change nothing until the next deploy.
 * (This is the documented "axios SEO + no ISR = frozen static page" trap.)
 *
 * 300s matches the homepage precedent — the page re-fetches its SEO row at
 * most once every 5 minutes, so admin edits show up on their own. Serving
 * is still from the cache, so user-facing TTFB is unchanged.
 */
export const revalidate = 300;

// Admin-panel key for this surface. The row does not exist yet — creating
// it in the panel under this exact slug is all that's needed to take over
// every field below.
const DPW_SEO_SLUG = "dpw";

/**
 * Fallback metadata — used when the API returns nothing (today's reality),
 * and ALSO per-field when the row exists but leaves a field blank.
 * Values carried over verbatim from the previous static `metadata` export
 * so the current live head is preserved byte-for-byte.
 */
const DPW_SEO_DEFAULTS = {
  // Title mirrors the Figma frame's own page title.
  title: "Procurement Resource | Claight - Procurement Intelligence, Decoded",
  description:
    "Every sourcing call, decision ready before you make it. Verified trade data, purpose-built AI, and global procurement analysts combined into one engine for procurement leaders.",
  keywords:
    "procurement intelligence, procurement analytics, sourcing data, supply chain intelligence, procurement AI, Claight, Procurement Resource",
  canonical: `${process.env.NEXT_PUBLIC_APP_URL ?? "https://www.procurementresource.com"}/dpw`,
  // Preserves TODAY'S behaviour: the page currently emits no robots meta,
  // i.e. it is indexable+followable by default. The index/noindex call the
  // user deferred ("decide later", 2026-08-18) becomes an ADMIN-PANEL
  // toggle once the row exists (IsIndex / IsFollow) — no code change.
  index: true,
  follow: true,
};

/** Shape of the `data` object returned by get-static-page-seo-details. */
type StaticPageSeo = {
  MetaTitle?: string | null;
  MetaDescription?: string | null;
  MetaKeywords?: string | null;
  MetaTags?: string | null;
  CanonicalUrl?: string | null;
  BreadCrumb?: string | null;
  IsIndex?: boolean | null;
  IsFollow?: boolean | null;
  page_name?: string | null;
};

/** Use the API value only when it is a genuinely non-empty string. */
const pick = (value: string | null | undefined, fallback: string) =>
  typeof value === "string" && value.trim() !== "" ? value.trim() : fallback;

/**
 * Metadata resolver — API-first, defaults-always.
 *
 * Deliberately different from the other static pages (supplier-compass,
 * digital-solutions, …): those `return;` (undefined) when the API misses,
 * which drops the page's title/description entirely and lets the root
 * layout's generic head take over. /dpw must never do that — a QR-landing
 * page with no title is worse than one with a hardcoded title — so this
 * ALWAYS returns a complete object, merged field by field.
 */
export async function generateMetadata(): Promise<Metadata> {
  // Belt-and-braces: pageSeoData already swallows its own errors, but this
  // must never be the thing that 500s the route.
  let seoData: StaticPageSeo | null = null;
  try {
    const response = await pageSeoData({ slug: DPW_SEO_SLUG });
    seoData = (response?.data as StaticPageSeo | undefined) ?? null;
  } catch {
    seoData = null;
  }

  const title = pick(seoData?.MetaTitle, DPW_SEO_DEFAULTS.title);
  const description = pick(
    seoData?.MetaDescription,
    DPW_SEO_DEFAULTS.description,
  );
  const keywords = pick(seoData?.MetaKeywords, DPW_SEO_DEFAULTS.keywords);
  const canonical = pick(seoData?.CanonicalUrl, DPW_SEO_DEFAULTS.canonical);
  // Booleans: only honour the API when a row actually came back, otherwise
  // `!!null` would silently coerce a missing row into noindex,nofollow.
  const index = seoData ? !!seoData.IsIndex : DPW_SEO_DEFAULTS.index;
  const follow = seoData ? !!seoData.IsFollow : DPW_SEO_DEFAULTS.follow;

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots: { index, follow },
    // Free-form admin field — emitted only when populated, so the fallback
    // path doesn't render an empty <meta name="meta-tags">.
    ...(seoData?.MetaTags ? { other: { "meta-tags": seoData.MetaTags } } : {}),
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

/* OLD (pre-API, 2026-08-18) — hardcoded static export, superseded by the
   generateMetadata() above. Its two values live on as DPW_SEO_DEFAULTS.
export const metadata: Metadata = {
  // Title mirrors the Figma frame's own page title.
  title: "Procurement Resource | Claight - Procurement Intelligence, Decoded",
  description:
    "Every sourcing call, decision ready before you make it. Verified trade data, purpose-built AI, and global procurement analysts combined into one engine for procurement leaders.",
};
*/

export default function DpwPage() {
  // Pure composition — every section owns its own background + container.
  // Nav-target sections are wrapped in <DpwSectionAnchor> so the sticky
  // header's nav can smooth-scroll to them by ref; sections stay
  // server-rendered (passed through as children of the client wrappers).
  return (
    <DpwScrollProvider>
      <DpwHeader />
      <DpwSectionAnchor name="top">
        <DpwHero />
      </DpwSectionAnchor>
      <WhyChooseUs />
      <DpwSectionAnchor name="flagship-solutions">
        <FlagshipSolutions />
      </DpwSectionAnchor>
      <DpwSectionAnchor name="digital-tools">
        <DigitalSolutions />
      </DpwSectionAnchor>
      <DpwSectionAnchor name="platforms">
        <PlatformsSection />
      </DpwSectionAnchor>
      <DpwSectionAnchor name="ai-engine">
        <AiEngineSection />
      </DpwSectionAnchor>
      <TestimonialBand />
      <DpwSectionAnchor name="contact">
        <DpwFooter />
      </DpwSectionAnchor>
      {/* Contact modal, auto-open on every page open/refresh (QR landing). */}
      <DpwAutoContactModal />
    </DpwScrollProvider>
  );
  /* OLD (pre ref-based scroll, 2026-08-18) — flat composition, header nav
     used #hash anchors:
    <>
      <DpwHeader />
      <DpwHero />
      <WhyChooseUs />
      <FlagshipSolutions />
      <DigitalSolutions />
      <PlatformsSection />
      <AiEngineSection />
      <TestimonialBand />
      <DpwFooter />
      <DpwAutoContactModal />
    </>
  */
}
