import MethodologyDetailContainer from "@/components/ui/sections/methodology/detail-page/MethodologyDetailContainer";
import { fetchSeoData } from "@/lib/seo-data/api";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const apiBody = {
    slug: `methodology/${slug}`,
  };

  const response = await fetchSeoData(apiBody);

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

  return (
    <>
      <MethodologyDetailContainer slug={slug} />
    </>
  );
}

export default MethodologyDetailPage;
