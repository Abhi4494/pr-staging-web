// import CustomPagination from "../../common/CustomPagination";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import LoaderV3 from "../../common/loader/LoaderV3";
import { useBlogHashTagProps } from "./BlogHashtagContainer";
import BlogTagCard from "./BlogTagCard";

export type Blogtag = {
  // Define any props if needed
  id: number;
  blogBgImage: string;
  headline: string;
  description: string;
  date: string;
  url: string;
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
  const { isLoading, data, tag, blogTagRef } = useBlogHashTagProps();

  const isDataTypeRight = Array.isArray(data) && data.length > 0;

  console.log(data);

  return (
    <>
      <section ref={blogTagRef}>
        <div className="stn-pad-x">
          <h2 className="text-purple-1 stn-h2 mb-6">#{tag.CategoryName}</h2>
          {isLoading ? (
            <>
              <div className="h-[300px] w-full">
                <LoaderV3 />
              </div>
            </>
          ) : !isDataTypeRight ? (
            <>
              <div className="h-[300px] w-full flex justify-center items-center">
                <NoSearchResults placeholder="No Blogs Available." />
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-3">
              {
                <>
                  {data.map((item, index: number) => {
                    const {
                      BlogID,
                      Title,
                      Url,
                      ShortDescription,
                      PublishedDate,
                      CardImage,
                    } = item;
                    return (
                      <BlogTagCard
                        key={index}
                        id={BlogID}
                        blogBgImage={CardImage}
                        headline={Title}
                        description={ShortDescription}
                        date={PublishedDate}
                        url={Url}
                      />
                    );
                  })}
                </>
              }
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default BlogTagList;

{
  /* <div className="flex justify-center items-center py-6">
                     <CustomPagination
                    page={page || 1}
                    totalPages={totalPages || 1} // Example total pages, adjust as needed
                    pageSize={pageSize || 6} // Example page size, adjust as needed
                    onPageChange={(newPage) => handlePageChange?.(newPage)}
                    onPageSizeChange={(newSize) =>
                      handlePageSizeChange?.(newSize)
                    }
                    pageSizeOptions={[6, 9, 15, 30]}
                  /> 
                  </div>*/
}
