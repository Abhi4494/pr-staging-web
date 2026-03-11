// "use client";

import React from "react";
import BlogDetailBanner from "@/components/ui/sections/blog-detail/Banner";
import Image from "next/image";
import RelatedBlogs from "@/components/ui/sections/blog-detail/RelatedBlogs";
import Tags from "@/components/ui/sections/blog-detail/Tags";
import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
import Icon from "@/components/svgs";
// import LeaveAComment from "@/components/ui/sections/blog-detail/LeaveAComment";
import {
  //  Comments,
  Comment,
} from "@/components/ui/sections/blog-detail/Comments";
import OtherBlogs from "@/components/ui/sections/blog-detail/OtherBlogs";
import { fetchBlogDetails } from "@/lib/blog-detail/api";
// const blogCardGradient = "linear-gradient(90deg, #FFF 33.98%, #EAEEFE 83.54%)";
// const blogIdGradient = "linear-gradient(90deg, #2100FF 0%, #AE0DFF 100%)";
import "./style.css";
import { Blog } from "@/interfaces";
import ImageComp from "@/components/ui/common/defaults/ImageComp";
// import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";
import { UrlParams } from "@/types";
import { fetchTagsList } from "@/lib/common/api";
import {
  isArrayValidAndNotEmpty,
  seoImage,
  seoImageObj,
  wrapTagWithContainer,
} from "@/utils/helpers";
import { cache } from "react";
import Link from "next/link";
import SharePrintActions from "@/components/ui/common/ShareAndPrint";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateBlogArticleSchema } from "@/lib/seo-data/blogArticleSchema";

// ========================================
// OPTIMIZATION 1: ISR Caching
// Cache blog pages for 5 minutes (300 seconds)
// ========================================
export const revalidate = 300;

// ========================================
// OPTIMIZATION 2: React Cache for API Deduplication
// Prevents duplicate API calls between generateMetadata and page component
// ========================================
const getBlogData = cache(async (slug: string) => {
  return await fetchBlogDetails(slug);
});

const getTagsData = cache(async () => {
  return await fetchTagsList({ tag_for: "Blog" });
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Use cached function - shared with page component
  const response = await getBlogData(slug);

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle,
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

const DUMMYBLOGDETAIL = {
  bannerImage: "/blog-detail/blog-detail-banner.webp",
};

const COMMENTS: Comment[] = [];

// ========================================
// OPTIMIZATION 5: Extracted Social Icons Component
// Reduces code duplication and bundle size
// ========================================
const SOCIAL_ICONS = [
  {
    src: "/blog-detail/facebook-logo.webp",
    alt: "facebook logo",
    href: "https://www.facebook.com/procurementresourceofficial",
    show: true,
  },
  {
    src: "/blog-detail/twitter-logo-2.webp",
    alt: "twitter logo",
    href: "https://twitter.com/procurementres",
    show: true,
  },
  {
    src: "/blog-detail/linkedin-logo.webp",
    alt: "linkedin logo",
    href: "https://www.linkedin.com/company/procurement-resource-official/",
    show: true,
  },
  {
    src: "/blog-detail/whatsapp-logo.webp",
    alt: "whatsapp logo",
    href: "https://wa.me/?text=Check%20this%20out%20https://www.procurementresource.com",
    show: true,
  },
] as const;

function SocialIcons({ size = 24 }: { size?: number }) {
  return (
    <>
      {SOCIAL_ICONS.map(
        (icon, index) =>
          icon.show && (
            <Link
              key={index}
              href={icon.href}
              className="w-full"
              aria-label={icon.alt}
            >
              <Image
                className={`w-${size === 24 ? 6 : 8} h-${size === 24 ? 6 : 8}`}
                src={icon.src}
                alt={icon.alt}
                width={size}
                height={size}
                loading="lazy"
              />
            </Link>
          ),
      )}
    </>
  );
}

function BLOGCONTENT({ content }: { content?: string }) {
  const contentWithTableContainer = wrapTagWithContainer(
    (!!content ? content : "") as string,
    "table",
  );

  return (
    <>
      {!!content && (
        <div className="blog-content">
          <div
            className="space-y-4"
            dangerouslySetInnerHTML={{ __html: contentWithTableContainer }}
          />
        </div>
      )}
    </>
  );
}

async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  // const [blogDetail, setBlogDetail] = React.useState(DUMMYBLOGDETAIL);
  const { slug } = await params;

  // ========================================
  // OPTIMIZATION 3: Parallel API Calls with Promise.allSettled
  // Fetch blog data and tags simultaneously for faster loading
  // ========================================
  const results = await Promise.allSettled([
    getBlogData(slug), // Uses cached function - no duplicate call!
    getTagsData(),
  ]);

  // Process blog data
  let blogDetail: Blog | undefined = undefined;
  const response = results[0].status === "fulfilled" ? results[0].value : null;
  if (response && response.statusCode === 200 && response.data) {
    blogDetail = response.data;
  }

  // Process tags data
  const tagsResponse2 =
    results[1].status === "fulfilled" ? results[1].value : null;
  const isTagResponseValid =
    tagsResponse2 &&
    tagsResponse2.statusCode === 200 &&
    tagsResponse2.data !== undefined;

  const tags =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse2.data)
      ? tagsResponse2.data
      : null;

  const formattedDate = new Date(
    blogDetail?.PublishedDate || "",
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const relatedBlogs = blogDetail?.relatedBlogs || [];

  const sideRelatedBlogs =
    relatedBlogs.length > 4 ? relatedBlogs.slice(0, 4) : relatedBlogs;
  const otherRelatedBlogs =
    relatedBlogs.length > 4
      ? [...relatedBlogs.slice(4, relatedBlogs.length), ...sideRelatedBlogs]
      : relatedBlogs;

  if (!blogDetail) notFound();

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/blog/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blog", url: "blogs" },
    { name: blogDetail.BreadCrumb || blogDetail.BlogTitle || slug, url: `${slug}` },
  ]);

  const blogArticleSchema = generateBlogArticleSchema({
    headline: blogDetail.MetaTitle || blogDetail.BlogTitle,
    description: blogDetail.MetaDescription || blogDetail.ShortDescription,
    url: pageUrl,
    image: blogDetail.BannerImage || blogDetail.CardImage || "",
    datePublished: blogDetail.PublishedDate || "",
    dateModified: blogDetail.PublishedDate || "",
  });

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", "@graph": [breadcrumbSchema, blogArticleSchema] }} />
      <div className="relative">
        <BlogDetailBanner
          image={DUMMYBLOGDETAIL.bannerImage}
          breadcrumb={blogDetail?.BreadCrumb}
          h1Text={blogDetail?.BlogTitle}
        />
        <div className="stn-pad-x w-full relative z-11 mob-lg:mt-[25px]">
          <h2 className="text-lg md:text-2xl max-md:mt-6 mb-4 md:text-white font-semibold capitalize">
          {/* The Impact of Efficient Market Research on Business Growth */}
          {blogDetail?.BlogTitle}
        </h2>
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
            <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full h-max">
              {/* OPTIMIZATION 4: Priority loading for hero image */}
              <ImageComp
                // src={DUMMYBLOGDETAIL.mainImage}
                src={blogDetail?.BannerImage || ""}
                width={800}
                height={450}
                alt={blogDetail?.BannerAltTag || ""}
                className="w-full h-auto object-cover rounded"
                defaultClassName="w-full h-full" //max-h-[300px]
                priority={true}
              />
              <div className="flex  justify-between items-center">
                <div className="flex flex-col md:flex-row gap-4 md:divide-x divide-gray-5 text-black-1">
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="clock1" />
                    {formattedDate}
                  </div>
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="comment" />
                    {/* {DUMMYBLOGDETAIL.comments.length} */}
                    {COMMENTS.length}
                  </div>
                  <SharePrintActions />
                  {/* <button className="flex items-center gap-1 pr-4">
                    <Icon name="share" />
                    Share
                  </button>
                  <button className="flex items-center gap-1 ">
                    <Icon name="print" />
                    Print
                  </button> */}
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <SocialIcons size={24} />
                </div>
              </div>
              {/* <div>{DUMMYBLOGCONTENT}</div> */}
              <div>
                <BLOGCONTENT content={blogDetail?.Description} />
              </div>
            </div>
            <div className="col-span-full xl:col-span-4 lg:col-span-4">
              <div className="sticky top-0 space-y-4">
                <RelatedBlogs relatedBlogs={sideRelatedBlogs} />
                {tags && tags.length !== 0 && <Tags tags={tags} />}
                <ContactUs title={blogDetail.BlogTitle} />
              </div>
            </div>
          </section>
          <div className="border-t border-b border-gray-iv flex flex-row justify-between items-center gap-4 py-6">
            <div className="bg-purple-1 text-white rounded-[40px] p-[10px_24px] opacity-50 cursor-not-allowed">
              other
            </div>
            <div className="flex flex-row gap-3">
              <SocialIcons size={32} />
            </div>
          </div>
          {/* <LeaveAComment /> */}
          {/* <Comments comment={COMMENTS} /> */}
          <OtherBlogs blogs={otherRelatedBlogs} />
        </div>
      </div>
    </>
  );
}

export default BlogDetail;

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
