import React from "react";
import Image from "next/image";
import Btn from "../../common/Btn";
import { fetchNewsLetter } from "@/lib/newsletter/api";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { NewsletterItem } from "@/interfaces";

const commodityArticles = [
  {
    title: "The Commodity Compass Week 28-29, 2025",
    link: "/newsletter/commodity/week-28-2025",
    description:
      "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
  },
  {
    title: "The Commodity Compass Week 26-27, 2025",
    link: "/newsletter/commodity/week-26-2025",
    description:
      "The Commodity Compass Newsletter for Weeks 26-27, 2025 records dominant...",
  },
  {
    title: "The Commodity Compass Week 24-25, 2025",
    link: "/newsletter/commodity/week-24-2025",
    description:
      "The Commodity Compass Newsletter for Weeks 24-25, 2025 records dominant...",
  },
  {
    title: "The Commodity Compass Week 22-23, 2025",
    link: "/newsletter/commodity/week-22-2025",
    description:
      "The Commodity Compass Newsletter for Weeks 22-23, 2025 records dominant...",
  },
];

interface NewsLetter {
  title: string;
  link: string;
  description: string;
}

const PrCommodityNewsletter = async () => {
  let commodityNewsLetter: NewsLetter[] = [];

  const body = {
    search_text: "",
    commodity_type: "Commodity",
    month: "",
    year: "",
  };

  const params = {
    page: 1,
    limit: 5,
  };

  const response = await fetchNewsLetter(body, params);

  if (
    response &&
    response.statusCode === 200 &&
    isArrayValidAndNotEmpty(response.data)
  ) {
    const rawApiData :NewsletterItem[] = response.data;
    commodityNewsLetter = rawApiData.map((data)=>{
      return {
        title: data.title,
        description: data.description || "",
        link: `/newsletter/${data.slug}`,
      }
    });
  } else {
    commodityNewsLetter = commodityArticles;
  }

  return (
    <div className="bg-white rounded-xl  border border-gray-4  p-4 md:p-7">
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-12 gap-6 items-center">
        {/* Left: Description and CTA */}
        <div className="space-y-3 md:col-span-1">
          <h2 className="stn-h2 text-purple-1 mb-1">Commodity Newsletter</h2>
          <p className="text-black-1 text-base sm:text-lg">
            Our team comprises of 200+ analysts with an average experience of
            over 9 years and related proficiency.
          </p>
          <div className="mt-2 inline-block">
            <Btn
              href="/newsletter/commodity"
              pressScale={0.97}
              className="bg-purple-1 flex justify-center items-center  text-white rounded-xl px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-lg font-normal mt-auto w-fit shadow-none hover:bg-purple-2 transition"
            >
              View All
            </Btn>
          </div>
        </div>
        {/* Middle: Cover Image */}
        <div className="md:col-span-1 w-full flex items-center">
          <Image
            src="/newsletter/comodity-ban.webp"
            alt="Commodity Newsletter"
            width={500}
            height={380}
            className="rounded-xl w-full object-cover"
            priority
          />
        </div>
        {/* Right: Article List */}
        <div className="md:col-span-1 w-full flex items-center">
          <Image
            src="/newsletter/comodity-new.webp"
            alt="Commodity Newsletter"
            width={500}
            height={380}
            className="rounded-xl custom-shadow"
            priority
          />
        </div>
        <div className="md:col-span-1 w-full flex items-center justify-end">
          <ul className="space-y-2">
            {commodityNewsLetter.map((item, idx) => (
              <li key={idx} className=" border border-gray-4 p-4 rounded-lg">
                <Btn
                  href={item.link}
                  pressScale={0.98}
                  className="text-xl mb-2 inline-block main-lora font-medium text-purple-1 hover:underline"
                >
                  {item.title}
                </Btn>
                <div className="text-black-1 text-base leading-relaxed line-clamp-2" dangerouslySetInnerHTML={{__html: item.description}}>
                  {/* {item.description} */}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrCommodityNewsletter;
