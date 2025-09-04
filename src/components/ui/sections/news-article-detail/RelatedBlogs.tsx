import { BlogContent } from "@/app/blog-listings/page";
import Image from "next/image";

function RelatedBlogs({ relatedBlogs }: { relatedBlogs: BlogContent[] }) {
  return (
    <>
      <div className="p-4 border border-gray-4 rounded bg-white">
        <h4 className="text-black-1 text-lg md:text-2xl capitalize font-semibold mb-5">
          Recent News & Articles
        </h4>
        <div className="space-y-4 divide-y divide-gray-4">
          {relatedBlogs && relatedBlogs.length > 0 ? (
            relatedBlogs.map((blog, index) => {
              // Check if it's the last blog to conditionally apply padding
              const isLastBlog = index === relatedBlogs.length - 1;

              return (
                <div
                  key={index}
                  className={`flex gap-2 items-center ${isLastBlog ? "" : "pb-4"}`}
                >
                  <div className="min-w-20">
                    <Image
                      className="w-full h-full rounded"
                      src={blog.blogBgImage}
                      alt={"blog image"}
                      width={500}
                      height={500}
                    />
                  </div>
                  <h5 className="text-purple-3 text-sm md:text-lg lg:text-sm xl:text-lg font-medium">
                    {blog.headline}
                  </h5>
                </div>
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
