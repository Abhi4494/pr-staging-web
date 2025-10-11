import Banner from "@/components/ui/sections/news-article-detail/Banner";
import React from "react";
import Icon from "@/components/svgs";
import Tags from "@/components/ui/sections/news-article-detail/Tags";
import RelatedBlogs from "@/components/ui/sections/news-article-detail/RelatedBlogs";
import { Clock } from "lucide-react";
import Image from "next/image";
import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import OtherArticle from "@/components/ui/sections/news-article-detail/OtherArticle";
import {
  DUMMYARTICLECONTENT,
  DUMMYARTICLEDETAIL,
  features,
  RELATEDARTICLE,
  TAGS,
} from "./NewsArticleStaticData";

type Props = {
  some?: string;
};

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

function NewsArticleDetailContainer(props: Props) {
  console.log(props);
  return (
    <>
      <div>
        <div className="relative bg-gray-1">
          <Banner />
          <div className="stn-pad-x w-full relative z-11 ">
            <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
              <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full shadow-[0px_8px_24px_rgba(149,157,165,0.2)] rounded bg-white p-3">
                <div className="position-relative overflow-hidden">
                  <Image
                    src={DUMMYARTICLEDETAIL.mainImage}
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
                  <RelatedBlogs relatedBlogs={RELATEDARTICLE} />
                  {TAGS && TAGS.length !== 0 && <Tags tags={TAGS} />}
                  <FeaturesList />
                  <ContactUs />
                </div>
              </div>
            </section>
          </div>
          <OtherArticle />
        </div>
      </div>
    </>
  );
}

export default NewsArticleDetailContainer;
