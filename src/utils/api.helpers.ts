import { fetchPostIndustries, fetchPostProducts } from "@/lib/common/api";
import {
  // fetchIndustries,
  // fetchProducts,
} from "@/lib/pcr/api";
import { API_PRODUCT_TYPE, ApiBody, ApiParams } from "@/types";

const message = "Error Fetching Required Data!!! Please Try Again.";

export async function loadIndustries() {
  // const resp = await fetchIndustries();
  const resp = await fetchPostIndustries();
  const industryData = resp.data.map(
    (d: {
      CategoryId: number;
      CategoryName: string;
      productCount: number;
      CategoryIcon: string;
      Url: string;
    }) => {
      return {
        id: d.CategoryId,
        name: d.CategoryName,
        productCount: `${d.productCount}+ products`,
        // icon: `/industrial-products-covered/${d.Url}.webp`,
        icon: d.CategoryIcon,
        alt: "",
        isActive: false,
      };
    }
  );

  if (resp.statusCode === 200) {
    return industryData;
  } else return [];
}

export async function loadProducts(body: ApiBody, params?: ApiParams) {
  if (!params) return;

  // const resp = await fetchProducts(params as Record<string, string | number>);
  const resp = await fetchPostProducts(params, body);
  const products = resp.data.map((product: API_PRODUCT_TYPE) => ({
    id: product.ProductID,
    name: product.Name,
    industryId: product.CategoryID,
    link: `/${product.Url}`,
  }));

  if (resp.statusCode === 200 && products.length > 0) {
    return products;
  } else return message;
}
