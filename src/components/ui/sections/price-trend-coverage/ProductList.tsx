import { Price_Trend_Product_TYPE } from "@/types";
import Link from "next/link";
import CustomLoader from "../../common/loader/LoaderV5";
import NoSearchResults from "../../common/defaults/NoSearchResults";

type Product = Price_Trend_Product_TYPE;

type Props = {
  productList: Product[];
  isLoading?: boolean;
};

function ProductList({ productList, isLoading }: Props) {
  const GRADIENT = {
    background: "linear-gradient(67deg, #E5EFF8 0%, #EBE1FF 100%)",
  };

  return (
    <>
      <section className="p-8">
        <div>
          <div
            className="grid grid-col-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 p-4 rounded-lg"
            style={GRADIENT}
          >
            {!isLoading ? (
              productList && productList.length > 0 ? (
                productList.map((product) => {
                  const { id, name, link } = product;
                  return (
                    <div
                      key={id}
                      className="text-center bg-white rounded border border-gray-4 industrial-product-card"
                    >
                      <Link
                        href={`/resource-center${link}-price-trends`}
                        className="p-2 block"
                      >
                        {name}
                      </Link>
                    </div>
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
    </>
  );
}

export default ProductList;
