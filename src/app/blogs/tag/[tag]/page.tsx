import BlogHashtagContainer from "@/components/ui/sections/blog-hashtag/BlogHashtagContainer";
import { fetchBlogTagDetail } from "@/lib/common/api";
import { ApiBody, ApiParams, UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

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
    return null;
  }
});

export async function generateMetadata({ params }: UrlParams<"tag">) {
  const { tag } = await params;

  const resp = await pageData({ TagUrl: tag }, { page: 1, limit: 1 });

  const seoData = resp ? resp.data : undefined;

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

async function BlogHashTagPage({ params }: UrlParams<"tag">) {
  const { tag } = await params;

  const tagDetailResponse = await pageData(
    { TagUrl: tag },
    { page: 1, limit: 1 }
  );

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
