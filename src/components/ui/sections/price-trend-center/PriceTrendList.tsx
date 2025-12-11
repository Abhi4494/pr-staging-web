import { Price_Trend_Product_TYPE } from "@/types";
import Link from "next/link";
import React from "react";

interface Props {
  products: Price_Trend_Product_TYPE[];
}

function Product(props: Price_Trend_Product_TYPE) {
  const { name, link } = props;
  return (
    <div
      //   key={id}
      className="text-center bg-white rounded border border-gray-4 industrial-product-card"
    >
      <Link href={`/resource-center/${link}-price-trends`} className="p-2 block">
        {name}
      </Link>
    </div>
  );
}

function PriceTrendList(props: Props) {
  const GRADIENT = {
    background: "linear-gradient(67deg, #E5EFF8 0%, #EBE1FF 100%)",
  };
  return (
    <section className="mb-0 md:space-y-8 space-y-4">
      <div className="bg-gray-4 stn-pad-x py-4 leading-12">
        <h2 className="stn-h2 font-normal text-purple-2 pl-4 border-l border-dark-purple-1">
          Price Trend
        </h2>
      </div>
      <div className="stn-pad-x pb-8">
        <div
          style={GRADIENT}
          className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 p-4 rounded-lg"
        >
          {props.products.map((product, index) => {
            return <Product key={index} {...product} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default PriceTrendList;
