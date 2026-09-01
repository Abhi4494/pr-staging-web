// import { BlogContent } from "@/app/blog-listings/page";
import { RelatedBlog } from "@/interfaces";
// import Image from "next/image";
import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";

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
                <Btn
                  href={blog.Url}
                  key={index}
                  pressScale={0.98}
                  className={`flex group gap-2 items-center ${
                    isLastBlog ? "" : "pb-4"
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
                        className="w-full h-full rounded"
                        src={blog.CardImage}
                        alt={blog.Title}
                        width={500}
                        height={500}
                        defaultClassName="w-full h-full rounded"
                        defaultImageClassName="w-full h-full"
                      />
                    </div> */}
                    <ImageComp
                      src={blog.CardImage}
                      alt={blog.Title}
                      width={500}
                      height={500}
                      defaultClassName="w-full h-full rounded"
                      defaultImageClassName="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="line-clamp-3 group-hover:underline w-8/12 text-purple-3 text-sm md:text-lg lg:text-sm xl:text-lg font-medium">
                    {blog.Title}
                  </h5>
                </Btn>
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
