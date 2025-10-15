// import CustomPagination from "../../common/CustomPagination";
import { useBlogHashTagProps } from "./BlogHashtagContainer";
import BlogTagCard from "./BlogHashtagSection";

export type BlogHashtag = {
  // Define any props if needed
  id: number;
  blogBgImage: string;
  headline: string;
  description: string;
  date: string;
};

// type Props = {
//   // Define any props if needed
//   blogHashtagsList: BlogHashtag[];
//   page?: number;
//   pageSize?: number;
//   totalPages?: number;
//   handlePageChange?: (newPage: number) => void;
//   handlePageSizeChange?: (newSize: number) => void;
// };

function BlogTagList() {

    // const 

  const blogHashtagsList: BlogHashtag[] = [];

  const {slug} = useBlogHashTagProps();

  return (
    <>
      <section>
        <div className="stn-pad-x">
          <h2 className="text-purple-1 stn-h2 mb-6">#{slug}</h2>
          <div className="flex flex-col gap-3">
            {blogHashtagsList && blogHashtagsList.length > 0 ? (
              <>
                {blogHashtagsList.map((item: BlogHashtag, index: number) => {
                  const { id, blogBgImage, headline, description, date } = item;
                  return (
                    <BlogTagCard
                      key={index}
                      id={id}
                      blogBgImage={blogBgImage}
                      headline={headline}
                      description={description}
                      date={date}
                    />
                  );
                })}

                <div className="flex justify-center items-center py-6">
                  {/* <CustomPagination
                    page={page || 1}
                    totalPages={totalPages || 1} // Example total pages, adjust as needed
                    pageSize={pageSize || 6} // Example page size, adjust as needed
                    onPageChange={(newPage) => handlePageChange?.(newPage)}
                    onPageSizeChange={(newSize) =>
                      handlePageSizeChange?.(newSize)
                    }
                    pageSizeOptions={[6, 9, 15, 30]}
                  /> */}
                </div>
              </>
            ) : (
              <div className="text-center text-gray-500">
                No Blogs Available
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogTagList;
