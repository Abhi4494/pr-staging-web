import Link from "next/link";
import React from "react";

type Product = {
  id: number;
  name: string;
  link: string;
};

type ProductsListSectionProps = {
  ProductsGroupBy4?: Product[][];
  isLoading?: boolean;
};

function ProductsListSection({
  ProductsGroupBy4,
  isLoading,
}: ProductsListSectionProps) {
  return (
    <>
      <section className="">
        <div className="bg-white rounded-t-4xl border border-gray-4 ">
          <div className=" m-8 mb-0 p-6 rounded-lg industrial-product-list-gradient">
            {!isLoading ? (
              <div className="flex flex-col gap-3 max-h-screen overflow-scroll scrollbar-hide">
                {ProductsGroupBy4 && ProductsGroupBy4.length > 0 ? (
                  ProductsGroupBy4.map((Products, id) => {
                    const noOfProducts = Products.length;
                    return (
                      <div
                        key={id}
                        className="flex tab-lg:flex-wrap lg:gap-6 gap-3"
                      >
                        {Products.map(({ id, name, link }) => {
                          return (
                            <div
                              key={id}
                              className={`${
                                noOfProducts > 3
                                  ? "basis-full md:flex-[1_1_40%] lg:flex-[1_1_0]"
                                  : ""
                              } text-center min-w-1/5 rounded border border-transparent hover:border-gray-4 bg-white industrial-product-card`}
                            >
                              <Link href={link}>
                                <span className="hidden">{id}</span>
                                <div className="p-2">{name}</div>
                              </Link>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center">No Products To Show!!!</div>
                )}
              </div>
            ) : (
              <div className="text-center">Loading...</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductsListSection;
