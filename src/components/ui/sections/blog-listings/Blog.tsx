import { BlogContent } from "@/app/blog-listings/page";
import Icon from "@/components/svgs";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function Blog(blogContent: BlogContent) {
  const { headline, content, date, blogBgImage, Url } = blogContent;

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

  // console.log(backgroundImageStyle,"ff");

  return (
    <>
      <Link
      href={`/blogs/${Url}`}
        className={`relative rounded-[20px] bg-cover bg-center w-full h-full border border-gray-4 bg-white/20`}
        // style={backgroundImageStyle}
        // data-type={backgroundImageStyle.backgroundImage}
      >
        <div className="absolute h-full w-full rounded-[20px] bg-white/20">
          <Image
            src={blogBgImage}
            width={500}
            height={500}
            alt={"background image for related blog"}
            className="w-full h-full object-cover rounded-[20px]"
            unoptimized={true}
          />
        </div>
        <div className="relative z-1 flex flex-col justify-between h-full p-3 bg-black/40 rounded-[20px]" >
          {/* <img src={blogBgImage} alt="wds" /> */}
          <div className="flex justify-between ">
            <div className="flex items-center gap-2 p-1 bg-black/50 rounded-lg text-white">
              <Icon name="clock" />
              {formattedDate}
            </div>
            <div className="p-1 bg-black/42 rounded-full">
              <ArrowRight className="-rotate-45" color="white" />
            </div>
          </div>
          <div className="flex flex-col pb-4 gap-2">
            <h4 className="font-semibold text-lg text-white">
              {headline}
            </h4>
            <p className="line-clamp-3 text-gray-1 opacity-80 ">{content}</p>
          </div>
        </div>
      </Link>
    </>
  );
}

export default Blog;
