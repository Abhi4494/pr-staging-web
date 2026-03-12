import MethodologyDetailContainer from "@/components/ui/sections/methodology/detail-page/MethodologyDetailContainer";
import { pageSeoData } from "@/utils/api.helpers";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { capitalize } from "@/utils/helpers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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
