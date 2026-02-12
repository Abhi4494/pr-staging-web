import Image from "next/image";
import { BlogHashtag } from "./BlogHashtagList";
import Icon from "@/components/svgs";
import { handleShare } from "@/utils/helpers";

function BlogHashtagSection({
  id,
  blogBgImage,
  headline,
  description,
  date,
}: BlogHashtag) {

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <div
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
            {headline} #{id}
          </h3>
          <p className="text-black-2">{description}</p>
          <div className="flex gap-6 text-black-2  justify-end">
            <div className="flex gap-1 items-center">
                <Icon name="clock1" />
                {formattedDate}
            </div>
            <button onClick={handleShare} className="flex gap-1 items-center">
                <Icon name="share" />
                {"Share"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogHashtagSection;
