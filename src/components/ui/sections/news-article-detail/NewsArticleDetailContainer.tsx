"use client";
import Banner from "@/components/ui/sections/news-article-detail/Banner";
import React from "react";
import Icon from "@/components/svgs";
import Tags from "@/components/ui/sections/news-article-detail/Tags";
import RecentArticles from "@/components/ui/sections/news-article-detail/RecentArticles";
import { Clock } from "lucide-react";
import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
import { CheckCircle } from "lucide-react";
import RelatedArticle from "@/components/ui/sections/news-article-detail/RelatedArticle";
import { features } from "./NewsArticleStaticData";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import { Article, HashTagList } from "@/interfaces";
import ImageComp from "../../common/defaults/ImageComp";
import { handlePrint, handleShare, wrapTagWithContainer } from "@/utils/helpers";

type Props = Article  & { tags: HashTagList[] };

const FeaturesList = () => (
  <div className="p-4 border border-gray-4 rounded bg-white flex ">
    <ul className="space-y-4 main-lora flex flex-col justify-around h-full">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start">
          <CheckCircle className="text-purple-1 w-4 h-5 flex-shrink-0 mt-1 mr-3" />
          <span className="text-base text-black-2">{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const [NewsArticlePropsProvider, useNewsArticleProps] =
  createPropsContext<Props>();

function NewsArticleDetailContainer(props: Props) {
  
  const descriptionWithTableContainer = wrapTagWithContainer(
    (!!props.Description ? props.Description : "") as string,
    "table"
  );

  return (
    <>
      <NewsArticlePropsProvider {...props}>
        <div>
          <div className="relative bg-gray-1">
            <Banner />
            <div className="stn-pad-x w-full relative z-11 max-md:mt-[25px]">
              <h2 className="text-black-1 text-xl md:text-2xl md:text-white mb-4 font-medium xl:pr-4">
                {props.Title}
              </h2>
              <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full ">
                <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full shadow-[0px_8px_24px_rgba(149,157,165,0.2)] rounded bg-white p-3">
                  <div className="position relative overflow-hidden">
                    <ImageComp
                      //   src={DUMMYARTICLEDETAIL.mainImage}
                      src={props.BannerImage}
                      width={500}
                      height={500}
                      alt="Blog Detail Image"
                      className="w-full h-auto object-cover rounded"
                      defaultClassName="w-full h-full max-h-[300px]"
                      defaultImageClassName="w-full h-full object-cover"
                      />
                    <div className="flex absolute top-2 left-2 items-center gap-2 bg-black/50 p-2 rounded-lg">
                      <Clock className="w-4 h-4 text-white" />
                      <span className="block text-white text-sm">
                        {props.PublishedDate}
                        {/* Sep 15, 2024 */}
                      </span>
                    </div>
                  </div>
                  <div className="flex mob-sm:flex-col sm:flex-row justify-between items-center">
                    <div className="flex flex-col md:flex-row gap-3">
                      {/* <span className="block text-black-2"> ~ Mansi Jain</span> */}
                      <span className="text-black-2 flex items-center truncate">
                        &tilde; {props.AddedBy}
                      </span>
                    </div>
                    <div className="flex md:flex-row justify-between gap-4 md:divide-x divide-gray-5 text-black-1">
                      <button onClick={handleShare} className="flex items-center gap-1 pr-4 text-black-2">
                        <Icon name="share" />
                        Share
                      </button>
                      <button onClick={handlePrint} className="flex items-center gap-1 text-black-2 ">
                        <Icon name="print" />
                        Print
                      </button>
                    </div>
                  </div>
                  <div className="article-description">
                    {/* <h2 className="text-black-1 text-xl md:text-2xl mb-4 font-medium xl:pr-4">
                      {props.Title}
                    </h2> */}
                    <div
                      className="space-y-4 [&>p]:text-black-2 [&>strong]:font-medium [&>a]:text-blue-1"
                      dangerouslySetInnerHTML={{
                        __html:
                        descriptionWithTableContainer || props.Description,
                      }}
                      />
                  </div>
                </div>
                <div className="col-span-full xl:col-span-4 lg:col-span-4">
                  <div className="sticky top-0 space-y-4">
                    { <RecentArticles />}
                    {props.tags && props.tags.length !== 0 && <Tags />}
                    <FeaturesList />
                    <ContactUs title={props.Title} type="article" />
                  </div>
                </div>
              </section>
              {false && (
                <section className="mt-[25px] md:mt-[50px] grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FeaturesList />
                  <ContactUs title={props.Title} type="article" />
                </section>
              )}
            </div>
            <RelatedArticle />
          </div>
        </div>
      </NewsArticlePropsProvider>
    </>
  );
}

export default NewsArticleDetailContainer;

// const leftSectionRef

// const { articlesList } = props;
// const isRecentNewsAvailable = articlesList && articlesList.length > 0;