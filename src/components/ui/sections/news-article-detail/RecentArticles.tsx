// import { BlogContent } from "@/app/blog-listings/page";
// import Image from "next/image";
import { useNewsArticleProps } from "./NewsArticleDetailContainer";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";

function RecentArticles() {
  const { recentNewsArticles } = useNewsArticleProps();
  const isValidArticleList =
    Array.isArray(recentNewsArticles) && recentNewsArticles.length > 0;
  const articlesList = isValidArticleList ? recentNewsArticles.slice(0, 5) : [];
  return (
    <>
      {isValidArticleList && (
        <div className="p-4 border border-gray-4 rounded bg-white">
          <h4 className="text-black-1 text-lg md:text-2xl capitalize font-semibold mb-5">
            Recent News & Articles
          </h4>
          <div className="space-y-4 divide-y divide-gray-4">
            {articlesList.map((article, index) => {
              // Check if it's the last blog to conditionally apply padding
              const isLastArticle = index === articlesList.length - 1;

              return (
                <Btn
                  href={article.Url}
                  key={index}
                  pressScale={0.98}
                  className={`flex gap-2 items-center group ${
                    isLastArticle ? "" : "pb-4"
                  }`}
                >
                  {/* CLS FIX: lock the thumbnail box to a fixed aspect ratio (~16:10, matching
                      the landscape CardImage) and let the image fill it with object-cover.
                      Previously the 500x500 (1:1) intrinsic dims reserved a SQUARE box before
                      load, then collapsed to the real landscape height once the image arrived
                      -> vertical layout shift. The aspect box keeps the reserved height identical
                      before/after load. overflow-hidden + object-cover crops cleanly. */}
                  <div className="w-4/12 aspect-[16/10] overflow-hidden rounded">
                    {/* OLD (pre-2026-06-26, caused thumbnail load shift):
                    <div className="w-4/12">
                      <ImageComp
                        src={article.CardImage}
                        alt={article.Title}
                        width={500}
                        height={500}
                        defaultClassName="w-full h-full rounded"
                        defaultImageClassName="w-full h-full"
                      />
                    </div> */}
                    <ImageComp
                      src={article.CardImage}
                      alt={article.Title}
                      width={500}
                      height={500}
                      defaultClassName="w-full h-full rounded"
                      defaultImageClassName="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="w-8/12 group-hover:underline line-clamp-3 text-purple-3 text-sm md:text-lg lg:text-sm xl:text-lg font-medium">
                    {article.Title}
                  </h5>
                </Btn>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default RecentArticles;
