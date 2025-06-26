import Link from "next/link";
import React from "react";

type Product = {
  id: string;
  name: string;
  link: string;
};

type ProductsListSectionProps = {
  ProductsGroupBy4: Product[][];
};

function ProductsListSection({ ProductsGroupBy4 }: ProductsListSectionProps) {
  return (
    <>
      <section className="">
        <div className="bg-white rounded-t-4xl border border-gray-4 ">
          <div className=" m-8 mb-0 p-6 rounded-lg industrial-product-list-gradient">
            <div className="flex flex-col gap-3 max-h-[500px] overflow-scroll scrollbar-hide">
              {ProductsGroupBy4.map((Products, id) => {
                const noOfProducts = Products.length;
                return (
                  <div key={id} className="flex gap-6">
                    {Products.map(({ id, name, link }) => {
                      return (
                        <div
                          key={id}
                          className={`${
                            noOfProducts > 3 ? "flex-1" : ""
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
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductsListSection;
