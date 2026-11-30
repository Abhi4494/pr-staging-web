import Image from "next/image";
import Icon from "@/components/svgs";
import { Blogtag } from "./BlogTagListing";
import { handleShareV2 } from "@/utils/helpers";
import Btn from "../../common/Btn";

function BlogTagCard({
  id,
  blogBgImage,
  headline,
  description,
  date,
  url,
}: Blogtag) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <Btn
        href={`/blog/${url}`}
        pressScale={0.98}
        className={`blog-${id} p-3 bg-gray-1 border border-gray-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-start rounded`}
      >
        <div className="lg:col-span-2 md:col-span-4">
          <Image
            src={blogBgImage}
            width={500}
            height={500}
            alt="Blog Hashtag"
            className="w-full h-full rounded"
          />
        </div>
        <div className="lg:col-span-10 md:col-span-8 flex flex-col gap-3">
          <h3 className="text-purple-3 text-lg xl:text-2xl font-semibold">
            {headline}
          </h3>
          <p className="text-black-2">{description}</p>
          <div className="flex gap-6 text-black-2  justify-end">
            <div className="flex gap-1 items-center">
              <Icon name="clock1" />
              {formattedDate}
            </div>
            <Btn
              onClick={() =>
                handleShareV2({
                  url: `/blog/${url}}`,
                  title: headline,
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

export default BlogTagCard;
