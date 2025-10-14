import PressReleaseContainer from "@/components/ui/sections/press-release/PressReleaseContainer";
import React from "react";


const PressRelease = async () => {
  return (
    <div className="bg-gray-1">
      <PressReleaseContainer />
    </div>
  );
};

export default PressRelease;


export async function generateMetadata() {
  return {
    title: "Press Releases | Procurement Resource",
    description: "Latest Press Releases Covering Industries and Markets by Trends, Volume and CAGR Globally for Different Market Categories.",
    alternates: {
      canonical: "https://www.procurementresource.com/pressreleases",
    },
    keywords: "Press Releases",
    robots: {
      index: true,  // Indexing is allowed (because of 'INDEX' in robots meta tag)
      follow: true, // Follow links is allowed (because of 'FOLLOW' in robots meta tag)
    },
    other: {
      "meta-tags": [
        { name: "description", content: "Latest Press Releases Covering Industries and Markets by Trends, Volume and CAGR Globally for Different Market Categories." },
        { property: "og:title", content: "Press Releases | Procurement Resource" },
        { name: "keywords", content: "Press Releases" },
        { property: "og:description", content: "Latest Press Releases Covering Industries and Markets by Trends, Volume and CAGR Globally for Different Market Categories." },
        { property: "og:url", content: "https://www.procurementresource.com/pressreleases" },
        { property: "og:image", content: "https://www.procurementresource.com/image/procurement-resource-white-logo.webp" },
        { name: "twitter:site", content: "@cliqtax" },
        { name: "twitter:title", content: "Press Releases | Procurement Resource" },
        { name: "twitter:description", content: "Latest Press Releases Covering Industries and Markets by Trends, Volume and CAGR Globally for Different Market Categories." },
        { name: "twitter:image", content: "https://www.procurementresource.com/image/procurement-resource-white-logo.webp" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "robots", content: "INDEX, FOLLOW" },
      ],
      breadcrumb: "Press Releases > Procurement Resource",
    },
  };
}