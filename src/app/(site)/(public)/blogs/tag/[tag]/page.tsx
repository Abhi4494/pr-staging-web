import BlogHashtagContainer from "@/components/ui/sections/blog-hashtag/BlogHashtagContainer";
import { fetchBlogTagDetail } from "@/lib/common/api";
import { ApiBody, ApiParams, UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import { pageTemporarilyUnavailable } from "@/utils/helpers";

// ISR (2026-07-10 — Phase 3 tag-listing batch). This tag listing rendered fully
// DYNAMICALLY (no revalidate + no generateStaticParams → Next keeps no cached
// copy, so every request re-renders). `revalidate = 300` renders each tag once,
// caches the output 5 min, and serves hits from cache with near-zero TTFB
// (matches the RD detail routes + homepage). CRASH-PREFLIGHT: data is fetched
// via axios (the cached pageData → fetchBlogTagDetail) with a notFound() guard —
// no headers()/cookies()/getRootUrl() in any render path — so the cacheable
// render carries no DYNAMIC_SERVER_USAGE risk. Reversible — delete the two
// exports below.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[tag]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO tags at build while
// flipping the segment into ISR mode: `dynamicParams` defaults to true, so the
// first hit for any tag renders on-demand AND caches for `revalidate` seconds.
// Mirrors news-and-articles/[slug]'s `() => []`.
export async function generateStaticParams() {
  return [];
}

const pageData = cache(async (body: ApiBody, params?: ApiParams) => {
  try {
    const response = await fetchBlogTagDetail(body, params);
    const isErrorCase =
      response === null || response?.statusCode !== 200 || !response?.data;

    if (isErrorCase) {
      return null;
    }

    return { data: response.data, totalBlogs: response.totalItems };
  } catch (err) {
    console.log(err);
    // OLD (preserved per memory rule): return null;
    // fetchBlogTagDetail now throws a plain Error for a transient failure
    // (5xx/network — see isTransientApiError) instead of collapsing to null.
    // This wrapper used to swallow ANY exception back to null here too,
    // which would re-collapse that throw and defeat the fix (the page below
    // reads `pageData() === null` as notFound()). Only the fetcher itself,
    // closest to the actual axios call, is allowed to decide null-vs-throw;
    // re-throw here so the nearest error.tsx boundary still catches it.
    throw err;
  }
});

export async function generateMetadata({ params }: UrlParams<"tag">) {
  const { tag } = await params;

  let resp;
  try {
    resp = await pageData({ TagUrl: tag }, { page: 1, limit: 1 });
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  const seoData = resp ? resp.data : undefined;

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

async function BlogHashTagPage({ params }: UrlParams<"tag">) {
  const { tag } = await params;

  let tagDetailResponse;
  try {
    tagDetailResponse = await pageData(
      { TagUrl: tag },
      { page: 1, limit: 1 }
    );
  } catch {
    try {
      revalidatePath(`/blogs/tag/${tag}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (tagDetailResponse === null) notFound();
  const { data, totalBlogs } = tagDetailResponse;

  const hashTag = {
    id: data.id,
    name: data.TagName,
    breadcrumb: data.BreadCrumb,
    url: data.TagUrl,
    description: data.ShortDescription,
    totalBlogs,
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blogs", url: "blogs" },
    { name: data.BreadCrumb || data.TagName || tag, url: `${tag}` },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div>
        <BlogHashtagContainer
          slug={tag}
          hashTag={hashTag}
          totalBlogs={totalBlogs}
        />
      </div>
    </>
  );
}

export default BlogHashTagPage;

// import BlogHashtagContainer from "@/components/ui/sections/blog-hashtag/BlogHashtagContainer";
// import { Category } from "@/interfaces";
// import { fetchCategories } from "@/lib/common/api";
// import { UrlParams } from "@/types";
// import { notFound } from "next/navigation";

// async function HashtagBlogs({ params }: UrlParams) {
//   const { slug } = await params;
//   let tag: Category | null = null;
//   const response = await fetchCategories();

//   const validtagLink = !!response
//     ? response.data.filter((tag: Category) => tag.Url === slug)
//     : [];

//   tag = validtagLink.length === 1 ? validtagLink[0] : null;

//   if (!tag) {
//     notFound();
//   }

//   return (
//     <>
//       <BlogHashtagContainer slug={slug} tag={tag} />
//     </>
//   );
// }

// export default HashtagBlogs;
