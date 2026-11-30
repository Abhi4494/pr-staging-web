import { NewsArticle } from "@/interfaces";
import { Clock, Share2 } from "lucide-react";
import ImageComp from "../../common/defaults/ImageComp";
import Link from "next/link";

type Props = {
  sideNewsNo: number;
  news: NewsArticle | null;
};

function SideNews(props: Props) {
  const { sideNewsNo, news } = props;
  if (sideNewsNo === 1 && news) {
    return (
      <>
        <Link
          href={`/news-and-articles/${news.Url}`}
          className="group flex lg:flex-row flex-col bg-white  gap-6 rounded-lg"
        >
          <div className="flex items-center md:flex-row lg:flex-row flex-col gap-4">
            <div className="lg:w-1/2 md:w-1/2 w-full">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-6" />
                    <span className="text-gray-6">{news.PublishedDate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-gray-6" />
                    <span className="text-gray-6 cursor-pointer">Share</span>
                  </div>
                </div>

                <div className="border-b border-gray-2"></div>

                <p className="text-black-2 text-base leading-relaxed">
                  {news.ShortDescription}
                </p>
              </div>
            </div>

            <div className="lg:w-1/2 md:w-1/2 w-full">
              <div className="relative h-64 w-full rounded-md overflow-hidden">
                <ImageComp
                  src={news.CardImage} // Replace with your image path
                  alt={news.Title}
                  className="rounded-md"
                  defaultClassName="w-full h-full"
                />
                <div className="absolute top-2  right-3 p-1 flex items-center gap-1 bg-black/10 text-white text-sm rounded backdrop-blur-[4.90px]">
                  <Clock className="w-4 h-4 text-light-purple" />
                  <span>{news.PublishedDate}</span>
                </div>
                <div className="absolute bottom-0 left-0 p-4  w-full">
                  <h3 className="text-white font-semibold text-lg leading-snug group-hover:underline">
                    {news.Title}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </>
    );
  }
  if (sideNewsNo === 2 && news) {
    return (
      <>
        <Link
          href={`/news-and-articles/${news.Url}`}
          className="group flex lg:flex-row  flex-col bg-white  gap-6 rounded-lg"
        >
          <div className="flex items-center md:flex-row lg:flex-row flex-col gap-4">
            <div className="md:w-4/10 w-full">
              <div className="relative h-55 w-full rounded-md overflow-hidden">
                <ImageComp
                  src={news.CardImage} // Replace with your image path
                  alt={news.Title}
                  className="rounded-md"
                  defaultClassName="w-full h-full"
                />
              </div>
            </div>

            <div className="md:w-6/10 w-full">
              <div className="flex flex-col  gap-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-6" />
                    <span className="text-gray-6">{news.PublishedDate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-gray-6" />
                    <span className="text-gray-6 cursor-pointer">Share</span>
                  </div>
                </div>
                <div className="border-b border-gray-2"></div>
                <div>
                  <h3 className="lg:text-xl text-purple-3 font-semibold text-lg group-hover:underline">
                    {news.Title}
                  </h3>
                  <p className="text-black-2 text-base leading-relaxed">
                    {news.ShortDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </>
    );
  }
}

export default SideNews;
