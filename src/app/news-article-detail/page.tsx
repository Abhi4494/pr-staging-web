"use client";
import Banner from "@/components/ui/sections/news-article-detail/Banner";
import React from "react";
import Icon from "@/components/svgs";
// import Tags from "@/components/ui/sections/news-article-detail/Tags";
// import RelatedBlogs from "@/components/ui/sections/news-article-detail/RecentArticles";
import { Clock } from "lucide-react";
import Image from "next/image";
import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import OtherArticle from "@/components/ui/sections/news-article-detail/RelatedArticle";
import { notFound } from "next/navigation";

// const RELATEDBLOGS = [
//   {
//     id: 1,
//     headline: "Enhance user experience with personalized recommendations",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/news-article/blog-card.webp",
//     Url: "/blogs/1",
//   },
//   {
//     id: 2,
//     headline: "Enhance user experience with personalized recommendations",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/news-article/blog-card.webp",
//     Url: "/blogs/2",
//   },
//   {
//     id: 3,
//     headline: "Boost engagement through interactive surveys and polls",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/news-article/blog-card.webp",
//     Url: "/blogs/3",
//   },
//   {
//     id: 4,
//     headline: "Streamline support with AI-driven chatbots",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/news-article/blog-card.webp",
//     Url: "/blogs/4",
//   },
// ];

// const TAGS = [
//   {
//     id: "1",
//     name: "Chemicals",
//   },
//   {
//     id: "2",
//     name: "FoodAndBeverages",
//   },
//   {
//     id: "3",
//     name: "Healthcare",
//   },
//   {
//     id: "4",
//     name: "FlavoursAndFragrances",
//   },
//   {
//     id: "5",
//     name: "Agriculture",
//   },
//   {
//     id: "6",
//     name: "Packaging",
//   },
//   {
//     id: "7",
//     name: "Energy",
//   },
//   {
//     id: "8",
//     name: "OperatingCosts",
//   },
//   {
//     id: "9",
//     name: "Gold",
//   },
//   {
//     id: "10",
//     name: "Machinery",
//   },
//   {
//     id: "11",
//     name: "Electronics",
//   },
//   {
//     id: "12",
//     name: "Durables",
//   },
// ];

const DUMMYBLOGDETAIL = {
  id: "1",
  title: "The Impact of Efficient Market Research on Business Growth",
  mainImage: "/news-article/article-detail-ban.webp",
  date: "2023-10-01",
  comments: [],
  tags: [],
  relatedBlogs: [],
  content: `
  <div class="text-black-2">

  <h2 class="text-black-1 text-xl md:text-2xl mb-4 font-medium">Gold prices have been recently rising amid slipping dollar value and global market instability</h2>

  <p class="mb-4">Steadily due to increased demand from investors, who are now seeking gold as a safe investment during uncertain times in the market. Several factors, such as economic instability, global conflicts (including the </p>

    <p class="mb-4">Steadily due to increased demand from investors, who are now seeking gold as a safe investment during uncertain times in the market. Several factors, such as economic instability, global conflicts (including the </p>

  <p class="mb-4">When we look at the current economic situation around the world, there are a few crucial factors to consider. First and foremost, concerns about inflation and shifts in central bank policies are playing a key role in impacting the market. Typically, when interest rates go up, gold becomes less attractive because it doesn't earn as much interest. However, the current scenario is more complex. Many investors are anxious that central banks may maintain high interest rates for an extended period, something that could hinder economic growth.</p>


   <p class="mb-4">When we look at the current economic situation around the world, there are a few crucial factors to consider. First and foremost, concerns about inflation and shifts in central bank policies are playing a key role in impacting the market. Typically, when interest rates go up, gold becomes less attractive because it doesn't earn as much interest. However, the current scenario is more complex. Many investors are anxious that central banks may maintain high interest rates for an extended period, something that could hinder economic growth.</p>


    <p class="mb-4">When we look at the current economic situation around the world, there are a few crucial factors to consider. First and foremost, concerns about inflation and shifts in central bank policies are playing a key role in impacting the market. Typically, when interest rates go up, gold becomes less attractive because it doesn't earn as much interest. However, the current scenario is more complex. Many investors are anxious that central banks may maintain high interest rates for an extended period, something that could hinder economic growth.</p>

  <p class="mb-4">When we look at the current economic situation around the world, there are a few crucial factors to consider. First and foremost, concerns about inflation and shifts in central bank policies are playing a key role in impacting the market. Typically, when interest rates go up, gold becomes less attractive because it doesn't earn as much interest. However, the current scenario is more complex. Many investors are anxious that central banks may maintain high interest rates for an extended period, something that could hinder economic growth.</p>
 
  <p class="mb-4">
    Interestingly, this has paradoxically made gold more appealing as a hedge against potential policy mistakes or economic downturns. On top of that, when the U.S. dollar weakens as it has done occasionally, gold becomes cheaper for buyers using other currencies, creating another reason for prices to rise.</p>

    <p class="mb-4">
    Market sentiment remains cautious, with every price dip viewed as a buying opportunity rather than a sign of declining demand.</p>

  <p class="mb-4">
    As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.</p>

  <p class="mb-4">
    As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.</p>

  <p class="mb-4">
    As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a 
    haven, it appears that the metal is positioned well to perform strongly, at least for now.</p>

      <p class="mb-4">
    As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.</p>

  </div>

  `,
};

const features = [
  "Keep your customers in the loop with live chat",
  "Enhance user experience with customizable notifications",
  "Increase engagement through personalized email updates",
  "Build trust with transparent order tracking systems",
  "Foster community with interactive social media features",
];

const DUMMYARTICLECONTENT = (
  <>
    <div>
      <div dangerouslySetInnerHTML={{ __html: DUMMYBLOGDETAIL.content }} />
    </div>
  </>
);

const NewsArticleDetail = () => {
  // const formattedDate = new Date(DUMMYBLOGDETAIL.date).toLocaleDateString(
  //   "en-US",
  //   {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //   }
  // );

  if (true) {
    notFound();
  }

  return (
    <div>
      <div className="relative bg-gray-1">
        <Banner />
        <div className="stn-pad-x w-full relative z-11 ">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
            <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full shadow-[0px_8px_24px_rgba(149,157,165,0.2)] rounded bg-white p-3">
              <div className="position-relative overflow-hidden">
                <Image
                  src={DUMMYBLOGDETAIL.mainImage}
                  width={500}
                  height={500}
                  alt="Blog Detail Image"
                  className="w-full h-auto object-cover rounded"
                />
                <div className="flex absolute top-7 left-16 items-center gap-2 bg-black/50 p-2 rounded-lg">
                  <Clock className="w-4 h-4 text-white" />
                  <span className="block text-white text-sm">
                    {" "}
                    Sep 15, 2024
                  </span>
                </div>
              </div>
              <div className="flex  justify-between items-center">
                <div className="flex flex-col md:flex-row gap-3">
                  <span className="block text-black-2"> ~ Mansi Jain</span>
                </div>
                <div className="flex flex-col md:flex-row gap-4 md:divide-x divide-gray-5 text-black-1">
                  {/* <div className="flex items-center gap-1 pr-4">
                    <Icon name="clock1" />
                    {formattedDate}
                  </div> */}
                  {/* <div className="flex items-center gap-1 pr-4">
                    <Icon name="comment" />
                    {DUMMYBLOGDETAIL.comments.length}
                  </div> */}
                  <div className="flex items-center gap-1 pr-4 text-black-2">
                    <Icon name="share" />
                    Share
                  </div>
                  <div className="flex items-center gap-1 text-black-2 ">
                    <Icon name="print" />
                    Print
                  </div>
                </div>
              </div>
              <div>{DUMMYARTICLECONTENT}</div>
              <div className="w-full flex items-center flex-wrap md:flex-nowrap  gap-6">
                <p className="text-black font-medium text-lg">
                  Read More About PVC Production Cost Reports
                </p>
                <Link href="" className="text-blue-1 text-lg">
                  Get Free Sample Copy in PDF
                </Link>
              </div>
            </div>
            <div className="col-span-full xl:col-span-4 lg:col-span-4">
              <div className="sticky top-0 space-y-4">
                {/* <RelatedBlogs relatedBlogs={RELATEDBLOGS} /> */}
                {/* {TAGS && TAGS.length !== 0 && <Tags tags={TAGS} />} */}
                <FeaturesList />
                <ContactUs />
              </div>
            </div>
          </section>
        </div>
        <OtherArticle />
      </div>
    </div>
  );
};

export default NewsArticleDetail;

const FeaturesList = () => (
  <div className="p-4 border border-gray-4 rounded bg-white">
    <ul className="space-y-4 main-lora">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start">
          <CheckCircle className="text-purple-1 w-4 h-5 flex-shrink-0 mt-1 mr-3" />
          <span className="text-base text-black-2">{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);
