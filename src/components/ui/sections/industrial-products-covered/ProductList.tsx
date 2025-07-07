import React, { CSSProperties } from "react";
import Link from "next/link";
import Icon from "@/components/svgs";

type Report = {
  title?: string;
  description: string;
};

type Product = {
  id: number;
  title: string;
  category: string;
  industry: string;
  description: string;
  reports: Report[] | string;
};

type Props = {
  style?: CSSProperties;
  products: Product[];
};


export default function ProductList({ products, style }: Props) {
  return (
    <section className="">
      <div className="stn-pad-x py-6 relative">
        <div className="absolute z-0 inset-0" style={style}></div>
        <div className=" relative z-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-gray-4 p-4 shadow-product-list bg-white/37 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center mb-4">
                  <p className="basis-[60%] line-clamp-2 font-medium text-lg text-purple-1">
                    {product.title}
                  </p>
                  <Link
                    href={`/product/${product.title}`}
                    className="text-purple-1 rounded-lg border border-purple-1 bg-white hover:bg-white/37 px-3 py-1"
                  >
                    View All
                  </Link>
                </div>
                <ul className="text-sm text-gray-700 list-disc space-y-2">
                  {Array.isArray(product.reports) ? (
                    product.reports.map(({ description }, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2 border-2 border-white bg-white/52 rounded-lg shadow-product-list p-2"
                      >
                        <Icon name="documentDesc" className="" />
                        <span>{description}</span>
                      </li>
                    ))
                  ) : (
                    <div className="px-3 text-black-2 text-ellipsis rounded-lg border-2 border-white bg-white/52 shadow-product-list">
                      {product.reports}
                    </div>
                  )}
                </ul>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center">
              No Results Found!!! Try Again
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


// const products = Array.from({ length: 15 }, (_, i) => ({
//   id: i,
//   title: `1,1-Difluoroethane`,
//   description: `Key Questions Covered: Global Market Demand, Pricing Trends, Cost Breakdown, Market Dynamics`,
//   reports: [
//     {
//       title: `Global Market Demand`,
//       description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
//     },
//     {
//       title: `Pricing Trends`,
//       description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
//     },
//     {
//       title: `Market Dynamics`,
//       description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
//     },
//   ],
// }));
