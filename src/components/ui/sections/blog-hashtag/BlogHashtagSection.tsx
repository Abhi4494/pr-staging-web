import Image from "next/image";
import { BlogHashtag } from "./BlogHashtagList";
import Icon from "@/components/svgs";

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
        className={`blog-${id} p-3 bg-gray-1 border border-gray-4 flex flex-col md:flex-row gap-4 items-start rounded`}
      >
        <div>
          <Image
            src={blogBgImage}
            width={500}
            height={500}
            alt="Blog Hashtag"
            className="w-full h-auto rounded"
          />
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-purple-3 text-lg md:text-2xl font-semibold">
            {headline} #{id}
          </h3>
          <p className="text-black-2">{description}</p>
          <div className="flex gap-6 text-black-2  justify-end">
            <div className="flex gap-1 items-center">
                <Icon name="clock1" />
                {formattedDate}
            </div>
            <div className="flex gap-1 items-center">
                <Icon name="share" />
                {"Share"}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogHashtagSection;
