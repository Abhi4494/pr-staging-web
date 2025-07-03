import React, { CSSProperties } from "react";
import Link from "next/link";
import Icon from "@/components/svgs";

type Props = {
  style?: CSSProperties;
};

const products = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  title: `1,1-Difluoroethane`,
  description: `Key Questions Covered: Global Market Demand, Pricing Trends, Cost Breakdown, Market Dynamics`,
  reports: [
    {
      title: `Global Market Demand`,
      description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
    },
    {
      title: `Pricing Trends`,
      description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
    },
    {
      title: `Market Dynamics`,
      description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
    },
  ],
}));

export default function ProductList({ style }: Props) {
  return (
    <section className="">
      <div className="stn-pad-x py-6 relative">
        <div className="absolute z-0 inset-0" style={style}></div>
        <div className=" relative z-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-xl border border-gray-4 p-4 shadow-product-list bg-white/37 hover:shadow-md transition"
            >
              <div className="flex justify-between items-center mb-4">
                <p className="font-medium text-lg text-purple-1">
                  {product.title}
                </p>
                <Link
                  href="#"
                  className="text-purple-1 rounded-lg border border-purple-1 bg-white hover:bg-white/37 px-3 py-1"
                >
                  View All
                </Link>
              </div>
              <ul className="text-sm text-gray-700 list-disc space-y-2">
                {product.reports.map(({ description }, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2 border-2 border-white bg-white/52 rounded-lg shadow-product-list p-2"
                  >
                    <Icon name="documentDesc" className="" />
                    <span>{description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="mb-[50px] stn-pad-x relative z-1 mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded border border-gray-300">
            ‹
          </button>
          <button className="px-3 py-1 rounded border border-gray-300 bg-purple-100 text-purple-700">
            1
          </button>
          <button className="px-3 py-1 rounded border border-gray-300">
            2
          </button>
          <button className="px-3 py-1 rounded border border-gray-300">
            ›
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span>Rows per page:</span>
          <select className="border border-gray-300 rounded px-2 py-1">
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>

        <Link href="#" className="text-blue-600 hover:underline font-medium">
          View All Products
        </Link>
      </div>
    </section>
  );
}
