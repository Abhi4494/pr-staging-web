// 2026-07-23 — dead-route cleanup: /blog-listings moved to dummy/ (unlinked duplicate of live /blogs).
// BlogContent type repointed to the live /blogs page, whose definition is byte-identical
// (and already the source for BlogListClient + BlogCarousel). OLD import kept below for reference.
// import { BlogContent } from "@/app/(site)/(public)/blog-listings/page";
import { BlogContent } from "@/app/(site)/(public)/blogs/page";
// import CustomPagination from "../../common/CustomPagination";
import Blog from "./Blog";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import { REF } from "@/types";

// const blogList = [1, 2, 3, 4, 5, 6, 7, 8, 9];

type Props = {
  blogList?: unknown[];
  page?: number;
  pageSize?: number;
  totalPages?: number;
  handlePageChange?: (newPage: number) => void;
  handlePageSizeChange?: (newSize: number) => void;
  blogsListRef?: REF<HTMLDivElement | null>;
};
// page, pageSize, totalPages, handlePageChange, handlePageSizeChange
function BlogList({ blogList, blogsListRef }: Props) {
  return (
    <>
      <section>
        <div ref={blogsListRef}>
          {/* <div>Blog list</div> */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4 stn-pad-x md:py-10">
            {blogList && blogList.length > 0 ? (
              blogList.map((item, index) => {
                return (
                  <div key={index} className="flex items-center justify-center">
                    <Blog {...(item as BlogContent)} />
                  </div>
                );
              })
            ) : (
              <div className="h-[60vh] flex justify-center items-center col-span-full text-center text-gray-500">
                <NoSearchResults placeholder="No Blogs available for given criteria" />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogList;

{
  /* <div className="flex justify-center items-center py-4">
  <CustomPagination
    page={page || 1}
    totalPages={totalPages || 1}
    pageSize={pageSize || 6}
    onPageChange={(newPage) => handlePageChange?.(newPage)}
    onPageSizeChange={(newSize) => handlePageSizeChange?.(newSize)}
    pageSizeOptions={[6, 9, 15, 30]}
  />
</div> */
}
