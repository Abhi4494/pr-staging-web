"use client";
import { Price_Trend_Product_TYPE, REF } from "@/types";
import React from "react";
import Btn from "../../common/Btn";
import CustomLoader from "../../common/loader/LoaderV5";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import useAuth from "@/hooks/useAuth";
// 2026-07-10 — pilot-slug guard retired with the /price-trends/[slug] clean-room
// EXPERIMENT (route + module backed up to
// dummy/old-code/2026-07-10/price-trends-slug-experiment). Import removed so the
// module can leave the build.
// OLD (preserved per never-delete-old-code rule):
//   import { isPriceTrendPilotSlug } from "@/lib/price-trends/pilotProducts";

interface Props {
  products: Price_Trend_Product_TYPE[];
  isLoading?: boolean;
  ref?: REF<HTMLDivElement | null>;
}

interface ProductProps extends Price_Trend_Product_TYPE {
  isUserLoggedIn: boolean;
}

function Product(props: ProductProps) {
  const { name, link, isUserLoggedIn } = props;
  // 2026-07-10 — /price-trends/[slug] clean-room experiment removed. The pilot
  // branch that pointed pilot products at that route is gone; ALL anonymous
  // visitors now fall through to the canonical /resource-center detail (same
  // destination every non-pilot product already used). Logged-in dashboard link
  // unchanged.
  // OLD (preserved per never-delete-old-code rule):
  //   const productUrl = isUserLoggedIn
  //     ? `price-trend-dashboard${link}`
  //     : isPriceTrendPilotSlug(link)
  //       ? `/price-trends${link}-price-trends`
  //       : `/resource-center${link}-price-trends`;
  const productUrl = isUserLoggedIn
    ? `price-trend-dashboard${link}`
    : `/resource-center${link}-price-trends`;
  return (
    <div
      //   key={id}
      className="text-center bg-white rounded border border-gray-4 industrial-product-card"
    >
      <Btn href={productUrl} pressScale={0.98} className="p-2 block">
        {name}
      </Btn>
    </div>
  );
}

function PriceTrendList(props: Props) {
  const { products, isLoading, ref } = props;
  const isUserLoggedIn = useAuth();

  const GRADIENT = {
    background: "linear-gradient(67deg, #E5EFF8 0%, #EBE1FF 100%)",
  };

  return (
    <section className="mb-0 md:space-y-8 space-y-4">
      <div ref={ref} className="bg-gray-4 stn-pad-x py-4 leading-12">
        <h2 className="stn-h2 font-normal text-purple-2 pl-4 border-l border-dark-purple-1">
          Price Trend
        </h2>
      </div>
      <div className="stn-pad-x pb-8">
        <div
          style={GRADIENT}
          className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 p-4 rounded-lg"
        >
          {!isLoading ? (
            isArrayValidAndNotEmpty(products) ? (
              products.map((product, index) => {
                return (
                  <Product
                    key={index}
                    {...product}
                    isUserLoggedIn={isUserLoggedIn}
                  />
                );
              })
            ) : (
              <div className="p-2 col-span-full flex items-center justify-center text-center">
                <NoSearchResults placeholder="No Products found for given criteria." />
              </div>
            )
          ) : (
            <div className="p-6 col-span-full text-center flex justify-center">
              <CustomLoader />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PriceTrendList;
