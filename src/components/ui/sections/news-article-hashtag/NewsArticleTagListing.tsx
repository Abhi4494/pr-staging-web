import NoSearchResults from "../../common/defaults/NoSearchResults";
// import LoaderV3 from "../../common/loader/LoaderV3";
import CustomLoader from "../../common/loader/LoaderV5";
import { useNewsArticalHashTagProps } from "./NewsArticleHashTagContainer";
import NewsArticleTagCard from "./NewsArticleTagCard";

interface Props {
  className?: string;
}

function NewsArticleTagList({className}:Props) {
  const { isLoading, data, hashTag, newsArticleTagRef } =
    useNewsArticalHashTagProps();

  const isDataTypeRight = Array.isArray(data) && data.length > 0;

  return (
    <>
      <section ref={newsArticleTagRef} className={`${className || ""}`}>
        <div className="stn-pad-x">
          <h2 className="text-purple-1 stn-h2 mb-1">#{hashTag.name}</h2>
          {!!hashTag.description && (
            <p className="mb-6">{hashTag.description}</p>
          )}
          {isLoading ? (
            <>
              <div className="h-[300px] w-full flex items-center justify-center">
                <CustomLoader/>
              </div>
            </>
          ) : !isDataTypeRight ? (
            <>
              <div className="h-[300px] w-full flex justify-center items-center">
                <NoSearchResults placeholder="No News or Articles Available." />
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-3">
              {
                <>
                  {data.map((item, index: number) => {
                    return <NewsArticleTagCard key={index} {...item} />;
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

export default NewsArticleTagList;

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
