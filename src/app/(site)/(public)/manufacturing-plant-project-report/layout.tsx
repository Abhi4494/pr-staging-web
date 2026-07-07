import { Children } from "@/types";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";

interface Props {
  children: Children;
}

// 2026-05-20 — ISR self-heal guard.
// Before this, neither this layout nor page.tsx declared `revalidate`, and
// the only data dependency (`pageSeoData`) is an AXIOS call — invisible to
// Next's fetch cache and not a dynamic signal. So Next statically generated
// this route ONCE at build time and froze it forever. When the SEO API
// hiccupped during a build, the breadcrumb fell back to "Reports" and
// metadata came back empty, and that dataless render was served to every
// user with no way to ever auto-recover (only a redeploy or a manual
// revalidatePath would fix it — which is exactly the incident that prompted
// the Revalidate path tool, now in the external Project Admin app).
//
// Declaring `revalidate` here (on the LAYOUT, so it governs the whole route
// segment — generateMetadata + the page body) converts the route to ISR:
// it regenerates in the background every 300s, so the moment the SEO API is
// healthy again the page self-heals without intervention.
//
// Per-CWV impact: neutral. ISR still serves the cached render instantly
// (stale-while-revalidate), so TTFB / LCP / FCP / CLS / INP are unchanged —
// this only adds a background refresh cycle. 300s mirrors the TTL already
// used by the homepage and the other listing/detail routes for consistency.
export const revalidate = 300;

export async function generateMetadata() {
  const apiBody = {
    slug: "manufacturing-plant-project-report",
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

function MCRLandingPageLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default MCRLandingPageLayout;
