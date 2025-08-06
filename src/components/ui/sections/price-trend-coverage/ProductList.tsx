import Link from "next/link";

type Product = {
  id: string;
  name: string;
  link?: string;
};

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
            className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-4 rounded-lg"
            style={GRADIENT}
          >
            {productList && productList.length > 0 ? (
              isLoading ? (
                <div className="p-6 col-span-full text-center">Loading...</div>
              ) : (
                productList.map((product) => {
                  const { id, name, link } = product;
                  return (
                    <div
                      key={id}
                      className="text-center bg-white rounded border border-gray-4"
                    >
                      <Link href={link ?? ""} className="p-2 block">
                        {name}
                      </Link>
                    </div>
                  );
                })
              )
            ) : (
              <div className="text-red-500 p-2 col-span-full text-center">
                No Products To Show!!!
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductList;
