import { BlogContent } from "@/app/blog-listings/page";
import Icon from "@/components/svgs";
import { ArrowRight } from "lucide-react";

function Blog(blogContent: BlogContent) {
  const {id, headline, content, date, blogBgImage } = blogContent;

  const backgroundImageStyle = {
    backgroundImage: `url(${blogBgImage})`,
  };

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <div
        className={` rounded-[20px] bg-cover bg-center w-full h-full border border-gray-4 bg-white/20`}
        style={backgroundImageStyle}
      >
        <div className="flex flex-col justify-between h-full p-3">
          <div className="flex justify-between ">
            <div className="flex items-center gap-2 p-1 bg-black/50 rounded-lg text-white">
              <Icon name="clock" />
              {formattedDate} 
            </div>
            <button className="p-1 bg-black/42 rounded-full">
                <ArrowRight className="-rotate-45" color="white"/>
            </button>
          </div>
          <div className="flex flex-col pb-4 gap-2">
            <h4 className="font-semibold text-lg text-white">
                {headline} {id ? `#${id}` : ""}
            </h4>
            <p className="line-clamp-3 text-gray-1 opacity-80 ">
                {content}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;
