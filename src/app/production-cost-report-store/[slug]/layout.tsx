import PCRPageContainer from "@/components/ui/sections/preseability-report/PCRPageContainer";
import { fetchPostProductsDetail } from "@/lib/pcr/api";
import { LayoutPropsProvider } from "@/providers/LayoutPropsProvider";
import { SeoMetaDeta, UrlParams } from "@/types";
import { pageNotFound, seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
// import Head from "next/head";
import React, { cache } from "react";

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

  return (
    <>
      <LayoutPropsProvider
        value={{ productDetails: resp as Record<string, unknown> }}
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
