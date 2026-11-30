// "use client";

import React from "react";
import BlogDetailBanner from "@/components/ui/sections/blog-detail/Banner";
import Image from "next/image";
import RelatedBlogs from "@/components/ui/sections/blog-detail/RelatedBlogs";
import Tags from "@/components/ui/sections/blog-detail/Tags";
import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
import Icon from "@/components/svgs";
import LeaveAComment from "@/components/ui/sections/blog-detail/LeaveAComment";
import Comments, {
  Comment,
} from "@/components/ui/sections/blog-detail/Comments";
import OtherBlogs from "@/components/ui/sections/blog-detail/OtherBlogs";
import Btn from "@/components/ui/common/Btn";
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

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchBlogDetails(slug);

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;

  if (!seoData) return;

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
  if (true) notFound();
  
  const { slug } = await params;

  let blogDetail: Blog | undefined = undefined;

  const response = await fetchBlogDetails(slug);

  if (response && response.statusCode === 200 && response.data) {
    blogDetail = response.data;
    // Object.assign(blogDetail, response.data);
  }

  const tagsResponse2 = await fetchTagsList({
    tag_for: "Blog", // Blog or News
  });
  // OLD (same crash class as news-and-articles/[slug]/page.tsx, 2026-05-28):
  // fetchTagsList returns `null` on any backend failure, so accessing
  // .statusCode without a null-guard would throw on prod 5xx/timeouts.
  // const isTagResponseValid =
  //   tagsResponse2.statusCode === 200 && tagsResponse2.data !== undefined;

  // NEW: null-guard (matches the pattern in blog/[slug]/page.tsx)
  const isTagResponseValid =
    tagsResponse2 &&
    tagsResponse2.statusCode === 200 &&
    tagsResponse2.data !== undefined;

  const tags =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse2.data)
      ? // ? tagsResponse.data.map((d: Category) => {
        //     return {
        //       id: d.CategoryId,
        //       name: d.CategoryName,
        //       productCount: `${d.productCount}+ products`,
        //       url: d.Url,
        //       icon: d.CategoryIcon ? d.CategoryIcon : "",
        //       alt: "No Image Avaialble",
        //     };
        //   })
        tagsResponse2.data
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

  return (
    <>
      <div className="relative">
        <BlogDetailBanner
          image={DUMMYBLOGDETAIL.bannerImage}
          breadcrumb={blogDetail?.BreadCrumb}
          h1Text={blogDetail?.BlogTitle}
        />
        <div className="stn-pad-x w-full relative z-11 mob-lg:mt-[25px]">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
            <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full h-max">
              <ImageComp
                // src={DUMMYBLOGDETAIL.mainImage}
                src={blogDetail?.BannerImage || ""}
                width={500}
                height={500}
                alt={blogDetail?.BannerAltTag || ""}
                className="w-full h-auto object-cover rounded"
                defaultClassName="w-full h-full " //max-h-[300px]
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
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="share" />
                    Share
                  </div>
                  <div className="flex items-center gap-1 ">
                    <Icon name="print" />
                    Print
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <Btn pressScale={0.9} className="w-full">
                    <Image
                      className="w-6 h-6"
                      src={"/blog-detail/facebook-logo.webp"}
                      alt="facebook logo"
                      width={500}
                      height={500}
                    />
                  </Btn>
                  <Btn pressScale={0.9} className="w-full">
                    <Image
                      className="w-full h-full"
                      src={"/blog-detail/twitter-logo-2.webp"}
                      alt="twitter logo"
                      width={500}
                      height={500}
                    />
                  </Btn>
                  <Btn pressScale={0.9} className="w-full">
                    <Image
                      className="w-full h-full"
                      src={"/blog-detail/linkedin-logo.webp"}
                      alt="linkedin logo"
                      width={500}
                      height={500}
                    />
                  </Btn>
                  <Btn pressScale={0.9} className="w-full">
                    <Image
                      className="w-6 h-6"
                      src={"/blog-detail/whatsapp-logo.webp"}
                      alt="whatsapp logo"
                      width={500}
                      height={500}
                    />
                  </Btn>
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
                <ContactUs />
              </div>
            </div>
          </section>
          <div className="border-t border-b border-gray-iv flex flex-row justify-between items-center gap-4 py-6">
            <div className="bg-purple-1 text-white rounded-[40px] p-[10px_24px]">
              other
            </div>
            <div className="flex flex-row gap-3">
              <Btn pressScale={0.9} className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/facebook-logo.webp"}
                  alt="facebook logo"
                  width={500}
                  height={500}
                />
              </Btn>
              <Btn pressScale={0.9} className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/twitter-logo-2.webp"}
                  alt="twitter logo"
                  width={500}
                  height={500}
                />
              </Btn>
              <Btn pressScale={0.9} className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/linkedin-logo.webp"}
                  alt="linkedin logo"
                  width={500}
                  height={500}
                />
              </Btn>
              <Btn pressScale={0.9} className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/whatsapp-logo.webp"}
                  alt="whatsapp logo"
                  width={500}
                  height={500}
                />
              </Btn>
            </div>
          </div>
          <LeaveAComment />
          <Comments comment={COMMENTS} />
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
