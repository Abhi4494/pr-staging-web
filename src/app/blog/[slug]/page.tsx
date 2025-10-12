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
// import { BlogContent } from "../../blog-listings/page";
import { fetchBlogDetails } from "@/lib/blog-detail/api";

const blogCardGradient = "linear-gradient(90deg, #FFF 33.98%, #EAEEFE 83.54%)";
const blogIdGradient = "linear-gradient(90deg, #2100FF 0%, #AE0DFF 100%)";
import "./style.css";
import { Blog } from "@/interfaces";
import ImageComp from "@/components/ui/common/defaults/ImageComp";
import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";
import { UrlParams } from "@/types";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchBlogDetails(slug);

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
  };
}

// const RELATEDBLOGS = [
//   {
//     id: 1,
//     headline: "Keep your customers in the loop with live chat",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-1.webp",
//   },
//   {
//     id: 2,
//     headline: "Enhance user experience with personalized recommendations",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-2.webp",
//   },
//   {
//     id: 3,
//     headline: "Boost engagement through interactive surveys and polls",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-3.webp",
//   },
//   {
//     id: 4,
//     headline: "Streamline support with AI-driven chatbots",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-4.webp",
//   },
// ];

// const OTHERBLOGS = [
//   {
//     id: 1,
//     headline: "Keep your customers in the loop with live chat",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-1.webp",
//   },
//   {
//     id: 2,
//     headline: "Enhance user experience with personalized recommendations",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-2.webp",
//   },
//   {
//     id: 3,
//     headline: "Boost engagement through interactive surveys and polls",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-3.webp",
//   },
//   {
//     id: 4,
//     headline: "Streamline support with AI-driven chatbots",
//     content:
//       "Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.",
//     date: "2023-10-01",
//     blogBgImage: "/blog-detail/right-image-4.webp",
//   },
// ];

const TAGS = [
  {
    id: "1",
    name: "Chemicals",
  },
  {
    id: "2",
    name: "FoodAndBeverages",
  },
  {
    id: "3",
    name: "Healthcare",
  },
  {
    id: "4",
    name: "FlavoursAndFragrances",
  },
  {
    id: "5",
    name: "Agriculture",
  },
  {
    id: "6",
    name: "Packaging",
  },
  {
    id: "7",
    name: "Energy",
  },
  {
    id: "8",
    name: "OperatingCosts",
  },
  {
    id: "9",
    name: "Gold",
  },
  {
    id: "10",
    name: "Machinery",
  },
  {
    id: "11",
    name: "Electronics",
  },
  {
    id: "12",
    name: "Durables",
  },
];

const DUMMYBLOGDETAIL = {
  id: "1",
  title: "The Impact of Efficient Market Research on Business Growth",
  bannerImage: "/blog-detail/blog-detail-banner.webp",
  mainImage: "/blog-detail/banner.webp",
  date: "2023-10-01",
  comments: [],
  tags: [],
  relatedBlogs: [],
  content: `
  <div class="text-black-2">
  <p class="mb-4">Market research is the process of trying to understand or analyze the market concerning a particular good or service, with the intention of trying to forecast the audience's response to a good or service.</p>
  
  <p class="mb-4">Market research helps businesses build and refine their business idea and strategy by looking at consumer behavior and economic trends. Through the process of gathering and analyzing the data, it is helpful in even helping a company understand its targeted market. It allows a firm to define its market niche and give feedback from consumers or any other information they may have on the level of concern they have towards a particular good or service.</p>

  <h4 class="text-black-1 text-2xl mb-4 font-medium">Classification of Market Research</h4>
  <p class="mb-4">Market research helps in drawing important conclusions no matter what the goal of the business may be, whether it is the analysis of consumer behavior in the purchase of goods or identifying the likelihood that a particular customer and consumers will agree to be charged a certain amount of money for a particular product category.</p>

  <p class="mb-4">The types of market research vary depending on the techniques and equipment used. These include:</p>
  
  <h5 class="text-black-1 text-lg font-medium mb-1">1) Primary Market Research:</h5>
  <p class="mb-4">Analysts conducting primary research (field research) independently gather first-hand data from a specific client or demographic group. They are in complete control of the entire process and the caliber of the research. Additionally, they have the choice of sharing or not sharing the data.</p>

  <h4 class="text-2xl text-black-1 mb-4 font-medium">Primary Market Research sources include:</h4>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">In-Depth Interviews:</h5>
  <p class="mb-4">To obtain the qualitative idea of the consumer experience of the target cohort, it is crucial to administer the interviews to the members of the cohort. They make it easy for the analysts and the interviewees to foster a one-on-one discussion session. The businesses can select the customers from its targeted group, which can either be current or prospective ones.</p>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Effective Consumer Surveys:</h5>
  <p class="mb-4">Surveys administered in-person, on paper, or through any internet-browsing device are incredibly informative. These are a set of questions intended to elicit as much information from clients and the public as possible concerning their attitude to business, the goods and services offered by businesses, and the experiences to be offered to clients.</p>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Role of Focus Groups:</h5>
  <p class="mb-4">Focus group is one of the most commonly used qualitative research methods. A special emphasis of the study is to understand and appreciate that a focus group comprises six to ten persons who tend to reply to online questionnaires that are offered to them. Another benefit of focus groups, which makes them convenient, is that data can be collected without ever having to meet the participants. However, as it has been discussed earlier, this method is more costly because sophisticated information is gathered using it.</p>

   <h5 class="text-lg text-black-1 mb-2 font-medium">2) Secondary Market Research:</h5>
  <p class="mb-4">Analysts that conduct secondary research, also known as desk research, obtain data on the target population that has already been collated and made widely available by other businesses or organizations. Therefore, secondary research is cost effective in terms of money as well as time. Companies need to proceed with caution while using secondary sources to gather data owing to the fact that while it may be useful in a certain capacity, it might serve a distinct role or provide information in a whole different segment of the market.</p>

  <h4 class="text-2xl text-black-1 mb-4 font-medium">Secondary Market Research Sources Include:</h4>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Utilizing public sources:</h5>
  <p class="mb-4">One of the best sources of getting free information is using libraries and any other public places. Normally, government libraries are free services, and those doing research can arrange the information that is given to them.</p>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Importance of Commercial Sources:</h5>
  <p class="mb-4">Literature from magazines, journals, television media and local newspapers is a good source of information for use in the research.</p>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Role of Educational Institutions:</h5>
  <p class="mb-4">Most universities and other educational institutions are valuable information sources since they conduct more research projects than any other corporate sector.</p>

  <h4 class="text-2xl text-black-1 mb-4 font-medium">Essential Steps in the Market Research Process:</h4>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Identifying the Research Problem:</h5>
  <p class="mb-4">Businesses must first determine why they are undertaking market research before collecting any data. Based on the preliminary levels of inquiry and observation, companies can start to decipher what consumers search online to know about their preferences, and this shall help in the definition of areas of focus and identification of relevant resources and tools for market research.</p>

  <h5 class="text-lg text-black-1 mb-2 font-medium">Defining the Sample:</h5>
  <p class="mb-4">Researchers require a sample, and this may be attained through sample selection procedures that the researchers employ to undertake market research.</p>

  <h4 class="text-2xl text-black-1 mb-4 font-medium">There are two methods to get a representative sample:</h4>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Probability Sampling:</h5>
  <p class="mb-4">Probability sampling is beneficial because it will allow the possibility of getting a sample that is randomly selected; hence, every member of the population has an equal probability of being selected.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Non-Probability Sampling:</h5>
  <p class="mb-4">Through non-probability sampling, different kinds of people are trying to get a representative sample that is more balanced.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Assessing the Competition:</h5>
  <p class="mb-4">Another critical aspect of the concept of market research refers to competitors’ assessment and measuring the numbers that they compile. Benchmarking efforts must be deployed to help businesses rapidly evaluate the quality, price, and sales volume together with competitors’ sustainability measures.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Implementing Data Collection:</h5>
  <p class="mb-4">The process begins with the development of a data collection software. Efficient data collection is important to avoid errors in market research.</p>
  
  <p class="text-lg text-black-1 mb-2 font-medium">Data Analysis:</p>
  <p class="mb-4">Finding answers will require in-depth research that is done without leaving any gaps. The results of the data analysis will be included in a report, which must be stated correctly for decisions to be taken effectively.</p>
  
  <p class="text-lg text-black-1 mb-2 font-medium">Evaluating Research Findings:</p>
  <p class="mb-4">Organizations should have all their research findings documented at this point and be ready for evaluation. They can provide an overview of their results, the state of their industries, their anticipated market share, and future trends.</p>
  
  <h4 class="text-2xl text-black-1 mb-4 font-medium">Advantages of Effective Market Research</h4>
 
  <h5 class="text-lg text-black-1 mb-2 font-medium">Informed Decision Making:</h5>
  <p class="mb-4">The decisions taken by the management determine the growth of an organization. With the help of market research, organizations can make informed decisions based on the results obtained that support their knowledge and experience.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Estimating Market Size:</h5>
  <p class="mb-4">This makes it possible for a researcher who is conducting market research to determine the extent of the market that needs to be covered to penetrate the market and to make sales, and profit is identified and determined during this study.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Understanding Customer Preferences:</h5>
  <p class="mb-4">To meet customers’ preferences, buying habits, and income levels, it is also important for the business to learn about changes in customer tastes and preferences. Through conducting market research, you can define the type of product that needs to be manufactured or sold.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Customer Perception Analysis:</h5>
  <p class="mb-4">In addition to generating data, market research is also helpful in understanding the customer’s perception towards the company or brand.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Assessing Customer Communication:</h5>
  <p class="mb-4">Market research can be looked at as a guide to customers’ interaction, both current and future.</p>
  
  <h5 class="text-lg text-black-1 mb-2 font-medium">Investment for Growth:</h5>
  <p class="mb-4">It will be useful for any company, as apart from the valuable information, it will also show researchers the right way to get the required sales.</p>
  
  <p class="text-lg mb-4">Market research helps businesses gain additional information about the market, the customers’ needs and the competition in that market. It relates numerous approaches that help business organizations collect crucial data to ensure that the strategic decisions are made and aligned with business environments and consumers’ demands and needs. This in turn leads to optimum business development, proper management of customer relations and enhanced decision making. Market research is an essential investment that helps with both short-term business problems and long-term, sustainable success.</p>
  
  <h4 class="text-2xl text-black-1 mb-4 font-medium">Procurement Resource: Your Reliable Market Research Specialist</h4>
  <p class="mb-4">Our aim at Procurement Resource is to emerge as your valued supply chain companion. We offer our customers a very wide choice of services that will allow your company to make rational business decisions to maximize the efficiency of your procurement strategy. To achieve profitable and sustainable growth, our expertise in supply chain information,  facilitates the process of making well-informed business decisions. Ensure you have better supplier options in your market through procurement plan improvement by seeking our services. Request a consultation with us now to see how you can make your business thrive in the fast pace global economy.</p>

  <div class="flex flex-col md:flex-row items-center gap-6 p-6 md:p-10 border border-gray-1 rounded-lg pr-gradient-1" style="background: ${blogCardGradient};">
<img src="/blog-detail/profile.webp" alt="Mack Marhon" class=" rounded-full">
<div class="">
  <p class="text-3xl  font-bold w-fit" style="background: ${blogIdGradient};background-clip: text;-webkit-background-clip: text;-webkit-text-fill-color: transparent;">Mack Marhon</p>
  <p class=" text-lg mb-2 text-black-1">Sales Lead</p>
  <p class=" text-black-2">Dynamic sales lead with a passion for driving growth and building strong client relationships. Committed to delivering innovative solutions that exceed expectations.</p>
  <div class="flex items-center gap-2 mt-4">
  <img src="/blog-detail/linkedin.webp" alt="" />
  <img src="/blog-detail/X.webp" alt="" />
  </div>
</div>
</div>
  </div>

  `,
};

// const DUMMYBLOGCONTENT = (
//   <>
//     <div>
//       <div dangerouslySetInnerHTML={{ __html: DUMMYBLOGDETAIL.content }} />
//     </div>
//   </>
// );

const COMMENTS: Comment[] = [
  //   {
  //     id: "1",
  //     name: "John Doe",
  //     date: "2023-10-01",
  //     comment: "This is a great article on market research!",
  //     },
  //     {
  //     id: "2",
  //     name: "Jane Smith",
  //     date: "2023-10-02",
  //     comment: "I found the section on primary market research very insightful.",
  //   },
];

function BLOGCONTENT({ content }: { content?: string }) {
  return (
    <>
      {!!content && (
        <div className="blog-content">
          <div
            className="space-y-4"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      )}
    </>
  );
}

async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  // const [blogDetail, setBlogDetail] = React.useState(DUMMYBLOGDETAIL);
  const { slug } = await params;
  // console.log(slug,"slug")

  let blogDetail: Blog | undefined = undefined;

  const response = await fetchBlogDetails(slug);

  if (response && response.statusCode === 200 && response.data) {
    blogDetail = response.data;
    // Object.assign(blogDetail, response.data);
    // console.log(blogDetail, "ser");
  }

  const tags = await loadIndustries();

  const formattedDate = new Date(
    blogDetail?.PublishedDate || ""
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
            <div className="col-span-full xl:col-span-8 lg:col-span-8 space-y-4 w-full">
              <ImageComp
                // src={DUMMYBLOGDETAIL.mainImage}
                src={blogDetail?.BannerImage || ""}
                width={500}
                height={500}
                alt={blogDetail?.BannerAltTag || ""}
                className="w-full h-auto object-cover rounded"
                defaultClassName="w-full h-full max-h-[300px]"
              />
              <div className="flex  justify-between items-center">
                <div className="flex flex-col md:flex-row gap-4 md:divide-x divide-gray-5 text-black-1">
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="clock1" />
                    {formattedDate}
                  </div>
                  <div className="flex items-center gap-1 pr-4">
                    <Icon name="comment" />
                    {DUMMYBLOGDETAIL.comments.length}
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
                  <button className="w-full">
                    <Image
                      className="w-6 h-6"
                      src={"/blog-detail/facebook-logo.webp"}
                      alt="facebook logo"
                      width={500}
                      height={500}
                    />
                  </button>
                  <button className="w-full">
                    <Image
                      className="w-full h-full"
                      src={"/blog-detail/twitter-logo-2.webp"}
                      alt="twitter logo"
                      width={500}
                      height={500}
                    />
                  </button>
                  <button className="w-full">
                    <Image
                      className="w-full h-full"
                      src={"/blog-detail/linkedin-logo.webp"}
                      alt="linkedin logo"
                      width={500}
                      height={500}
                    />
                  </button>
                  <button className="w-full">
                    <Image
                      className="w-6 h-6"
                      src={"/blog-detail/whatsapp-logo.webp"}
                      alt="whatsapp logo"
                      width={500}
                      height={500}
                    />
                  </button>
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
                {TAGS && TAGS.length !== 0 && <Tags tags={tags} />}
                <ContactUs />
              </div>
            </div>
          </section>
          <div className="border-t border-b border-gray-iv flex flex-row justify-between items-center gap-4 py-6">
            <div className="bg-purple-1 text-white rounded-[40px] p-[10px_24px]">
              other
            </div>
            <div className="flex flex-row gap-3">
              <button className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/facebook-logo.webp"}
                  alt="facebook logo"
                  width={500}
                  height={500}
                />
              </button>
              <button className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/twitter-logo-2.webp"}
                  alt="twitter logo"
                  width={500}
                  height={500}
                />
              </button>
              <button className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/linkedin-logo.webp"}
                  alt="linkedin logo"
                  width={500}
                  height={500}
                />
              </button>
              <button className="w-full">
                <Image
                  className="w-8 h-8"
                  src={"/blog-detail/whatsapp-logo.webp"}
                  alt="whatsapp logo"
                  width={500}
                  height={500}
                />
              </button>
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
