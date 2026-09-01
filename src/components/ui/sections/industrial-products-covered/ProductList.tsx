import React, { CSSProperties } from "react";
import Icon from "@/components/svgs";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import Btn from "../../common/Btn";

type Report1 = {
  title?: string;
  description: string;
};

export type Product1 = {
  id: number;
  title: string;
  category: string;
  industry: string;
  description: string;
  reports: Report1[] | string;
};

export type Report = {
  id: number;
  ShortName: string;
  Url: string;
};

export type Product = {
  id: number;
  title: string;
  industryId: number;
  industryName?: string;
  description: string;
  url: string;
  reports: Report[] | string;
};

type Props = {
  style?: CSSProperties;
  products: Product[];
  // products1: Product1[];
};

const isReportsPresent = (reports: Report[] | string): reports is Report[] => {
  return Array.isArray(reports) && reports.length > 0;
};

export default function ProductList({ products, style }: Props) {
  return (
    <section className="">
      <div className="stn-pad-x py-6 relative">
        <div className="absolute z-0 inset-0" style={style}></div>
        {true && (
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
                    <Btn
                      href={`/production-cost-report-store/${product.url}`}
                      pressScale={0.97}
                      className="text-purple-1 rounded-lg border border-purple-1 bg-white hover:bg-white/37 px-3 py-1"
                    >
                      {isReportsPresent(product.reports) ? "View All" : "View"}
                    </Btn>
                  </div>
                  <ul className="text-sm text-gray-700 list-disc space-y-2">
                    {Array.isArray(product.reports) &&
                    product.reports.length > 0 ? (
                      product.reports.map(({ ShortName, Url }, idx) => (
                        <li
                          key={idx}
                          className="flex border-2 border-white bg-white/52 rounded-lg shadow-product-list p-2"
                        >
                          <Btn
                            href={`/cost-analysis/${Url}`}
                            pressScale={0.98}
                            className="flex items-center gap-2"
                          >
                            <Icon name="documentDesc" className="" />
                            <span className="line-clamp-2 xl:line-clamp-none">
                              {ShortName}
                            </span>
                          </Btn>
                        </li>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-black-2 text-ellipsis rounded-lg border-2 border-white bg-white/52 shadow-product-list">
                        <span className="line-clamp-4">
                          {product.description}
                        </span>
                      </div>
                    )}
                  </ul>
                </div>
              ))
            ) : (
              <div className="col-span-full flex items-center justify-center text-center">
                <NoSearchResults placeholder="No Products found for given criteria."/>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

{
  /* {false && (
  <div className=" relative z-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
    {products1.length > 0 ? (
      products1.map((product) => (
        <div
          key={product.id}
          className="flex flex-col rounded-xl border border-gray-4 p-4 shadow-product-list bg-white/37 hover:shadow-md transition"
        >
          <div className="flex justify-between items-center mb-4">
            <p className="basis-[70%] line-clamp-2 font-medium text-lg text-purple-1">
              {product.title}
            </p>
            <Link
              href={`/${product.title}`}
              className="text-purple-1 rounded-lg border border-purple-1 bg-white hover:bg-white/37 px-3 py-1"
            >
              View All
            </Link>
          </div>
          <ul className="text-sm text-gray-700 space-y-2 flex flex-col h-full">
            {Array.isArray(product.reports) ? (
              product.reports.map(({ ShortName, Url }, idx) => (
                <li
                  key={idx}
                  className="flex border-2 border-white bg-white/52 rounded-lg shadow-product-list p-2"
                >
                  <Link
                    href={`/${Url}`}
                    className="flex items-center gap-2"
                  >
                    <Icon name="documentDesc" className="" />
                    <span className="line-clamp-2 xl:line-clamp-none">
                      {ShortName}
                    </span>
                  </Link>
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
)} */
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
