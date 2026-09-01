// 2026-07-23 — dead-route cleanup: /blog-listings moved to dummy/ (unlinked duplicate of live /blogs).
// BlogContent type repointed to the live /blogs page (byte-identical definition). OLD import kept below.
// import { BlogContent } from "@/app/(site)/(public)/blog-listings/page";
import { BlogContent } from "@/app/(site)/(public)/blogs/page";
import { handleShareV2 } from "@/utils/helpers";
import { Share2 } from "lucide-react";
import Image from "next/image";
import Btn from "../../common/Btn";

function Blog(blogContent: BlogContent) {
  const { headline, content, date, blogBgImage, Url, categoryName } =
    blogContent;

  // const backgroundImageStyle = blogBgImage
  //   ? {
  //       backgroundImage: `url(${blogBgImage.trim()})`,
  //       backgroundSize: "cover",
  //       backgroundPosition: "center",
  //     }
  //   : {};

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <Btn
        href={`/blog/${Url}`}
        pressScale={0.98}
        className={`@container group relative flex flex-col justify-between rounded-lg bg-cover bg-center w-full h-full border border-gray-4 bg-white`}
        // style={backgroundImageStyle}
        // data-type={backgroundImageStyle.backgroundImage}
      >
        <div className="h-56 w-full rounded-t-lg">
          <Image
            src={blogBgImage}
            width={500}
            height={500}
            alt={headline}
            className="w-full h-full object-cover rounded-t-lg"
          />
        </div>
        <div className="relative z-1 flex flex-col h-full p-3 ">
          {/* <img src={blogBgImage} alt="wds" /> */}
          {/* <div className="flex justify-between ">
            <div className="flex items-center gap-2 p-1 rounded-lg">
              <Icon name="clock" />
              {formattedDate}
            </div>
          </div> */}
          <div className="flex items-center justify-between gap-2 text-gray-6 pb-3">
            <div className="flex justify-between @max-2xs:flex-col">
              {categoryName && (
                <div className="flex gap-2 items-center">
                  <p>{categoryName}</p>
                  <p className="w-[1px] h-4 bg-black-2"></p>
                </div>
              )}
              {formattedDate && (
                <div
                  className={`flex gap-2 items-center ${categoryName ? "@2xs:px-2" : "@2xs:pr-2"}`}
                >
                  <p>{formattedDate}</p>
                  <p className="hidden w-[1px] h-4 bg-black-2"></p>
                </div>
              )}
            </div>
            <Btn
              onClick={() =>
                handleShareV2({ url: `/blog/${Url}`, title: headline })
              }
              pressScale={0.97}
              className="text-sm flex items-center gap-2"
            >
              <Share2 size={16} />
              <span>Share</span>
            </Btn>
          </div>
          <div className="flex flex-col pb-4 gap-2">
            {/* <h4 className="font-semibold line-clamp-2 group-hover:underline text-black-1 text-lg">
              {headline}
            </h4> */}
            <h2 className="font-semibold line-clamp-2 group-hover:underline text-black-1 text-lg">
              {headline}
            </h2>
            <p className="line-clamp-3 text-black-2">{content}</p>
          </div>
        </div>
      </Btn>
    </>
  );
}

export default Blog;
