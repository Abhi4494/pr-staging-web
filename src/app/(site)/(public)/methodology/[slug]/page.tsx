import MethodologyDetailContainer from "@/components/ui/sections/methodology/detail-page/MethodologyDetailContainer";
import { pageSeoData } from "@/utils/api.helpers";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { capitalize } from "@/utils/helpers";

// ISR (2026-07-10 — Phase 3 slug batch). This route rendered fully DYNAMICALLY
// (no revalidate + no generateStaticParams → Next keeps no cached copy, so every
// request re-renders). `revalidate = 300` renders each slug once, caches the
// output 5 min, and serves hits from cache with near-zero TTFB (matches the RD
// detail routes + homepage). CRASH-PREFLIGHT: data is fetched via axios
// (pageSeoData) and the page gates on a hardcoded 9-slug allowlist + notFound()
// — no headers()/cookies()/getRootUrl() in any render path — so the cacheable
// render carries no DYNAMIC_SERVER_USAGE risk. Reversible — delete the two
// exports below.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[slug]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO slugs at build while
// flipping the segment into ISR mode: `dynamicParams` defaults to true, so the
// first hit for any valid slug renders on-demand AND caches for `revalidate`
// seconds (invalid slugs still notFound() as before). Mirrors
// news-and-articles/[slug]'s `() => []`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const apiBody = {
    slug: `methodology/${slug}`,
  };

  const response = await pageSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;
  if (!seoData) return;

  return {
    title: seoData.MetaTitle || "Procurement Resource",
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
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

async function MethodologyDetailPage({ params }: UrlParams) {
  const { slug } = await params;

    const validSlugs = [
    {
      id: 1,
      slug: "price-trends",
    },
    {
      id: 2,
      slug: "procure360",
    },
    {
      id: 3,
      slug: "manufacturing-plant-project-report",
    },
    {
      id: 4,
      slug: "production-cost-report",
    },
    {
      id: 5,
      slug: "forecasting",
    },
    {
      id: 6,
      slug: "sustainability",
    },
    {
      id: 7,
      slug: "complexity-reduction",
    },
    {
      id: 8,
      slug: "digital-cost-model",
    },
    {
      id: 9,
      slug: "packaging-consultancy",
    },
  ];

  if (!validSlugs.some((validSlug) => validSlug.slug.includes(slug))) {
    notFound();
  }

  const breadcrumbName =
    slug === "manufacturing-plant-project-report"
      ? "Manufacturing Plant Project Reports"
      : slug === "production-cost-report"
      ? "Production Cost Report"
      : capitalize(slug.split("-").join(" "));

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Methodology", url: "methodology" },
    { name: breadcrumbName, url: `${slug}` },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <MethodologyDetailContainer slug={slug} />
    </>
  );
}

export default MethodologyDetailPage;
