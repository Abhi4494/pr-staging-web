import Icon from "@/components/svgs";
import { NewsArticle } from "@/interfaces";
import ImageComp from "../../common/defaults/ImageComp";
import { handleShareV2 } from "@/utils/helpers";
import Btn from "../../common/Btn";

function NewsArticleTagCard(props: NewsArticle) {
  const {
    ArticleID,
    // ArticleType,
    Title,
    Url,
    ShortDescription,
    CardImage,
    // BannerImage,
    PublishedDate,
  } = props;

  const formattedDate = new Date(PublishedDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <Btn
        href={`/news-and-articles/${Url}`}
        pressScale={0.98}
        className={`blog-${ArticleID} p-3 bg-gray-1 border border-gray-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-start rounded`}
      >
        <div className="lg:col-span-2 md:col-span-4">
          <ImageComp
            src={CardImage}
            width={500}
            height={500}
            alt="Blog Hashtag"
            className="w-full h-full rounded"
            defaultClassName="w-full h-full"
          />
        </div>
        <div className="lg:col-span-10 md:col-span-8 flex flex-col gap-3">
          <h3 className="text-purple-3 text-lg xl:text-2xl font-semibold">
            {Title}
          </h3>
          <p className="text-black-2">{ShortDescription}</p>
          <div className="flex gap-6 text-black-2  justify-end">
            <div className="flex gap-1 items-center">
              <Icon name="clock1" />
              {formattedDate}
            </div>
            <Btn
              onClick={() =>
                handleShareV2({
                  url: `/news-and-articles/${Url}`,
                  title: Title,
                })
              }
              pressScale={0.97}
              className="flex gap-1 items-center"
            >
              <Icon name="share" />
              {"Share"}
            </Btn>
          </div>
        </div>
      </Btn>
    </>
  );
}

export default NewsArticleTagCard;
