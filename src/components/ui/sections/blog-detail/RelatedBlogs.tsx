// import { BlogContent } from "@/app/blog-listings/page";
import { RelatedBlog } from "@/interfaces";
// import Image from "next/image";
import ImageComp from "../../common/defaults/ImageComp";
import Link from "next/link";

function RelatedBlogs({ relatedBlogs }: { relatedBlogs?: RelatedBlog[] }) {
  if (!relatedBlogs) return null;

  return (
    <>
      <div className="p-4 border border-gray-4 rounded bg-white">
        <h4 className="text-black-1 text-lg md:text-2xl capitalize font-semibold mb-5">
          related blogs
        </h4>
        <div className="space-y-4 divide-y divide-gray-4">
          {/* {relatedBlogs && relatedBlogs.length > 0 ? ( */}
          {true ? (
            relatedBlogs.map((blog, index) => {
              // Check if it's the last blog to conditionally apply padding
              const isLastBlog = index === relatedBlogs.length - 1;

              return (
                <Link
                  href={blog.Url}
                  key={index}
                  className={`flex group gap-2 items-center ${
                    isLastBlog ? "" : "pb-4"
                  }`}
                >
                  <div className="w-4/12">
                    <ImageComp
                      className="w-full h-full rounded"
                      src={blog.CardImage}
                      alt={blog.Title}
                      width={500}
                      height={500}
                      defaultClassName="w-full h-full rounded"
                      defaultImageClassName="w-full h-full"
                    />
                  </div>
                  <h5 className="line-clamp-3 group-hover:underline w-8/12 text-purple-3 text-sm md:text-lg lg:text-sm xl:text-lg font-medium">
                    {blog.Title}
                  </h5>
                </Link>
              );
            })
          ) : (
            <div className="text-red-500">Loading...</div>
          )}
        </div>
      </div>
    </>
  );
}

export default RelatedBlogs;
