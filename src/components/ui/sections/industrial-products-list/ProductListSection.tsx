import React from "react";
import CustomLoader from "../../common/loader/LoaderV5";
import Btn from "../../common/Btn";

type Product = {
  id: number;
  name: string;
  link: string;
};

type ProductsListSectionProps = {
  productList?: Product[];
  isLoading?: boolean;
  hasMoreProducts?: boolean;
  ref:
    | React.RefObject<HTMLDivElement>
    | ((node: HTMLDivElement | null) => void);
};

function ProductsListSection({
  productList,
  isLoading,
  ref,
  hasMoreProducts,
}: ProductsListSectionProps) {
  return (
    <>
      <section className="">
        <div className="bg-white rounded-t-4xl border border-gray-4 ">
          <div className="m-4 sm:m-8 mb-0 p-2 sm:p-6 rounded-lg industrial-product-list-gradient">
            {/* Length:{productList?.length} */}
            {!isLoading ? (
              <div className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 p-4 rounded-lg max-h-screen overflow-y-auto scrollbar-hide">
                {productList && productList.length > 0 ? (
                  <>
                    {productList.map((product, index) => {
                      // const noOfProducts = Products.length;
                      const { id, name, link } = product;
                      return (
                        <div
                          key={index}
                          className="text-center min-w-1/5 rounded border border-transparent hover:border-gray-4 bg-white industrial-product-card"
                        >
                          <div>
                            <Btn
                              href={`/production-cost-report-store${link}`}
                              aria-label={`View ${name} details`}
                              pressScale={0.98}
                            >
                              <span className="hidden">{id}</span>
                              <div className="p-2">{name}</div>
                            </Btn>
                          </div>
                        </div>
                      );
                    })}
                    {hasMoreProducts && (
                      <div ref={ref} className="col-span-full flex justify-center items-center py-4">
                        <CustomLoader />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="col-span-full text-center">
                    No Products To Show!!!
                  </div>
                )}
              </div>
            ) : (
              <div className="flex justify-center items-center py-5">
                <CustomLoader />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductsListSection;

// ${
//noOfProducts > 3
//? "basis-full md:flex-[1_1_40%] lg:flex-[1_1_0]"
//: ""
//}
