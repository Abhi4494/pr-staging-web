import { SeoMetaDeta } from "@/types";
import Head from "next/head";

function SeoHeadMetaData({ seoData }: { seoData: SeoMetaDeta }) {
  return (
    <>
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
    </>
  );
}

export default SeoHeadMetaData;
