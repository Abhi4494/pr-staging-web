import { fetchPostProductsDetail } from "@/lib/pcr/api";
import { SeoMetaDeta } from "@/types";
import Head from "next/head";
import React from "react";

// Layout component that will fetch SEO data server-side
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Fetch SEO data server-side
  const bodyData = { url: slug };
  const resp = (await fetchPostProductsDetail(bodyData)) as {
    seoData: SeoMetaDeta;
  };
  const { seoData } = resp;

  // Check if meta data is available
  const isMetaDataAvailable = seoData && Object.values(seoData).length > 0;

  return (
    <>
      {/* Head component to dynamically set meta tags */}
      {isMetaDataAvailable && (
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
      )}

      {children}
    </>
  );
}
