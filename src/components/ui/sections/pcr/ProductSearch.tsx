"use client";

import { useDebounce } from "@/hooks/useDebounce";
import { convertDataToProductTypeData } from "@/utils/helpers";
import Link from "next/link";
import React from "react";
import { Product } from "../industrial-products-covered/ProductList";

const ProductSearch = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [displayContactUs, setDisplayContactUs] = React.useState("");

  const fetchProductsList = useDebounce(async (query: string) => {
    setProducts([]);
    const params = new URLSearchParams({
      page: "1",
      pageSize: "50",
    });
    // if (searchTerm) params.append("search", searchTerm);
    try {
      const resp = await fetch(
        `/api/industrial-products-list?${params.toString()}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_type: "PCR",
            category_id: "",
            search_text: query,
          }),
        }
      );
      const { data } = await resp.json();
      if (data && data.length > 0) {
        const productsList = convertDataToProductTypeData(data);
        setProducts(productsList as Product[]);
        setLoading(false);
        setDisplayContactUs("hide");
      } else setDisplayContactUs("show");
    } catch (err) {
      setLoading(false);
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, 100);

  return (
    <section className="mb-0">
      <div className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1  mb-6">
          Check Our Reports - Search by Product
        </h2>

        <div className="w-full max-w-8xl flex items-center 2xl:w-full 2xl:max-w-none  gap-8 flex-wrap sm:flex-nowrap">
          <div className="relative w-full">
            <div className="relative z-20 px-3 py-2 flex gap-2 bg-[#eeeff5de] border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <input
                type="text"
                value={searchTerm}
                placeholder="Search for Products"
                className="w-full outline-none pr-4"
                onChange={(e) => {
                  setLoading(true);
                  setSearchTerm(e.target.value);
                  fetchProductsList(e.target.value);
                }}
              />
              <button className="bg-purple-1 text-white px-8 py-3 rounded-xl hover:bg-purple-2 transition md:w-[150px]">
                Search
              </button>
            </div>
            <div
              className={`absolute z-11 w-full -translate-y-2 ${
                loading ? "bg-gray-2" : "bg-white"
              } rounded-b-xl`}
            >
              {/* {searchTerm !== "" && ( */}
              {true && (
                <div
                  className={`shadow-sm rounded-b-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center ${
                    displayContactUs !== "show"
                      ? "max-h-60 translate-y-3 space-y-2 overflow-y-auto"
                      : ""
                  }  ${
                    loading ? "bg-gray-2" : "bg-white"
                  }`}
                >
                  {!loading ? (
                    products && products.length > 0 ? (
                      products.map((product) => {
                        return (
                          <div key={product.id} className="">
                            <Link
                              href={`${product.url}`}
                              className="block w-fit px-4 py-1 hover:bg-white/15"
                            >
                              {product.title}
                            </Link>
                          </div>
                        );
                      })
                    ) : (
                      displayContactUs === "show" && (
                        <div className="pt-4 pb-6 px-4 shadow-sm rounded-b-xl translate-y-3">
                          No Products Found!!!{" "}
                          <Link
                            href={"/contact-us"}
                            className="text-blue-1 font-bold"
                          >
                            Contact Us
                          </Link>
                        </div>
                      )
                    )
                  ) : (
                    <div className="col-span-full flex items-center justify-center w-full h-19">
                      Loading...
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <Link
            href={"/industrial-products-covered"}
            className="flex items-center justify-center w-full sm:w-[250px] h-[58px] border border-indigo-400 text-indigo-700 rounded-xl hover:bg-indigo-50 transition"
          >
            {/* View All Reports */}
            View All Products
          </Link>
          {/* <button className="w-[150px] h-[58px] border border-indigo-400 text-indigo-700 rounded-xl hover:bg-indigo-50 transition text-md ">
                        Contact Us
                    </button> */}
        </div>
      </div>
    </section>
  );
};

export default ProductSearch;
