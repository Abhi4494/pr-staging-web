import PCRPageContainer from "@/components/ui/sections/preseability-report/PCRPageContainer";
import { fetchPostProductsDetail } from "@/lib/pcr/api";
// "Latest Developments" card (2026-06-01): SSR first-page (limit 4) fetch for
// the right-column news card on this PCR product page. owner_type="pcr-product",
// owner_id=product id. Returns the items array already gated to [] on
// error/non-200/no-data, threaded to the client tree via LayoutPropsProvider
// → read by page.tsx → passed to ProductOverview. See api.sever.ts.
import { fetchServerLatestNewsFirstPage } from "@/lib/price-trends/api.sever";
import { LayoutPropsProvider } from "@/providers/LayoutPropsProvider";
import { SeoMetaDeta, UrlParams } from "@/types";
import { pageNotFound, seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
// import Head from "next/head";
import React, { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// FAQPage JSON-LD (2026-06-01) — built from the same `product_faqs` array the
// visible <ProductFaqs/> accordion uses (see resource-center for the pattern).
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import type { API_ProductFaqs } from "@/interfaces";
import { generatePCRReportSchema } from "@/lib/seo-data/pcrReportSchema";
import { generatePCRProductSchema } from "@/lib/seo-data/pcrProductSchema";

// export const dynamic = "force-dynamic";
// export const revalidate = 0;

const getPostProductsDetailCached = cache(async (bodyData: { url: string }) => {
  try {
    const resp = await fetchPostProductsDetail(bodyData);

    // If API returns null/undefined or malformed, normalize it
    if (!resp || typeof resp !== "object") return null;

    return resp;
  } catch (err) {
    // log server-side (optional)
    console.error("fetchPostProductsDetail failed:", err);
    return null;
  }
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Fetch SEO data server-side
  const bodyData = { url: slug };
  // const resp = (await fetchPostProductsDetail(bodyData)) as {
  //   seoData: SeoMetaDeta;
  // };
  const resp = (await getPostProductsDetailCached(bodyData)) as {
    seoData: SeoMetaDeta;
  };

  if (!resp) return pageNotFound;

  const { seoData } = resp;

  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
    };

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

// Layout component that will fetch SEO data server-side
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const bodyData = { url: slug };

  const resp = await getPostProductsDetailCached(bodyData);

  if (!resp) notFound();

  const typedResp = resp as Record<string, unknown>;
  const seoData = typedResp.seoData as SeoMetaDeta | undefined;
  const productName = (typedResp.name as string) || slug;

  // SSR "Latest Developments" first page (owner_type="pcr-product"). Fail-soft
  // to [] (the helper guards a missing/blank owner_id and any error). Threaded
  // into LayoutPropsProvider below so the client page can hand it to the card.
  const latestNews = await fetchServerLatestNewsFirstPage(
    "pcr-product",
    typedResp.id as string,
    4
  );

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/production-cost-report-store/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    {
      name: "Production Cost Report Store",
      url: "production-cost-report-store",
    },
    { name: seoData?.BreadCrumb || productName, url: `${slug}` },
  ]);

  const pricingDetails = typedResp.pricingDetails as
    | Record<string, unknown>[]
    | undefined;
  const firstPrice =
    Array.isArray(pricingDetails) && pricingDetails.length > 0
      ? String(pricingDetails[0].ClusterPrice)
      : undefined;

  const reportSchema = generatePCRReportSchema({
    name:
      seoData?.MetaTitle || `${productName} Production Cost Analysis Report`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    productName,
    image: `${baseUrl}/banner-right-img.webp`,
    datePublished: (typedResp.CreatedDate as string) || "",
    dateModified: (typedResp.CreatedDate as string) || "",
  });

  const productSchema = generatePCRProductSchema({
    name:
      seoData?.MetaTitle || `${productName} Production Cost Analysis Report`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    image: `${baseUrl}/banner-right-img.webp`,
    slug,
    category: (typedResp.category as Record<string, string>)?.CategoryName as
      | string
      | string[]
      | undefined,
    ...(firstPrice && firstPrice !== "Infinity" ? { price: firstPrice } : {}),
  });

  // FAQPage — same `product_faqs` data the visible <ProductFaqs/> renders; null
  // when the product has no FAQs, so it's spread into the @graph conditionally.
  const faqSchema = generateFaqSchema(
    typedResp.productFaqs as API_ProductFaqs[] | null | undefined
  );

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            reportSchema,
            productSchema,
            // FAQPage — omitted entirely when the product has no FAQs.
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
      <LayoutPropsProvider
        value={{ productDetails: resp as Record<string, unknown>, latestNews }}
      >
        <PCRPageContainer slug={slug}>{children}</PCRPageContainer>
      </LayoutPropsProvider>
      {/* {children} */}
    </>
  );
}

// Check if meta data is available
// const { slug } = await params;

// // Fetch SEO data server-side
// const bodyData = { url: slug };
// const resp = (await fetchPostProductsDetail(bodyData)) as {
//   seoData: SeoMetaDeta;
// };
// const { seoData } = resp;
// const isMetaDataAvailable = seoData && Object.values(seoData).length > 0;
/* {isMetaDataAvailable && (
  <Head>
    {seoData.MetaTitle && <title>{seoData.MetaTitle}</title>}
    {seoData.MetaKeywords && (
      <meta name="keywords" content={seoData.MetaKeywords} />
    )}
    {seoData.MetaDescription && (
      <meta name="description" content={seoData.MetaDescription} />
    )}
    {seoData.MetaTags && <meta name="tags" content={seoData.MetaTags} />}
    {seoData.CanonicalUrl && (
      <link rel="canonical" href={seoData.CanonicalUrl} />
    )}
    {(seoData.IsFollow != undefined || seoData.IsIndex != undefined) && (
      <meta
        name="robots"
        content={`${seoData.IsIndex ? "index" : "noindex"} ${
          seoData.IsFollow ? "follow" : "nofollow"
        }`}
      />
    )}
    {seoData.BreadCrumb && (
      <script type="application/ld+json">
        {`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "${seoData.BreadCrumb}",
              "item": "${seoData.CanonicalUrl}"
            }
          ]
        }`}
      </script>
    )}
  </Head>
)} */
