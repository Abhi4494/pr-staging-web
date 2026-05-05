import { fetchPostIndustries, fetchPostProducts } from "@/lib/common/api";
import // fetchIndustries,
// fetchProducts,
"@/lib/pcr/api";
import { API_PRODUCT_TYPE, ApiBody, ApiParams } from "@/types";
import { randInt } from "./helpers";
import { fetchMetadataFromAPI, fetchSeoData } from "@/lib/seo-data/api";
import { cache } from "react";
import axios from "axios";

const message = "Error Fetching Required Data!!! Please Try Again.";

// Discriminator for which count field the caller wants surfaced on the
// industry tile / pill. The /industries endpoint returns three parallel
// counts per category — one per product-line surface — and the caller
// picks the one that matches the page they are rendering:
//   - "pcr" → industrial products (default; preserves legacy callers)
//   - "mrr" → MCR market research reports
//   - "pt"  → price-trend products
// Keeping this internal (not exported) on purpose: callers pass the
// string literal directly and TS narrows it through the union below.
type IndustryCountKind = "pcr" | "mrr" | "pt";

export async function loadIndustries(kind: IndustryCountKind = "pcr") {
  const INDUSTRIES = [
    {
      id: 1,
      name: "Agriculture",
      productCount: "120+ products",
      icon: "/industrial-products-covered/Agriculture.webp",
      alt: "",
      isActive: true,
    },
    {
      id: 2,
      name: "Chemicals",
      productCount: "100+ products",
      icon: "/industrial-products-covered/chemicals.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 3,
      name: "Food and Beverages",
      productCount: "120+ products",
      icon: "/industrial-products-covered/food-and-beverages.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 4,
      name: "Healthcare",
      productCount: "100+ products",
      icon: "/industrial-products-covered/Healthcare.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 5,
      name: "Flavours and Fragrances",
      productCount: "100+ products",
      icon: "/industrial-products-covered/flavours-and-fragrances.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 6,
      name: "Packaging",
      productCount: "100+ products",
      icon: "/industrial-products-covered/packaging.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 7,
      name: "Energy, Metals and Minerals",
      productCount: "100+ products",
      icon: "/industrial-products-covered/energy-metals-and-minerals.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 8,
      name: "Operating Costs, Logistics and Utilities",
      productCount: "100+ products",
      icon: "/industrial-products-covered/operating-costs-logistics-and-utilities.webp",
      alt: "",
      isActive: false,
    },
    {
      id: 9,
      name: "Machinery, Electronics and Durables",
      productCount: "100+ products",
      icon: "/industrial-products-covered/forklift-truck-3d-model-in-blue-and-purple-theme.webp",
      alt: "",
      isActive: false,
    },
  ];

  // const resp = await fetchIndustries();
  const resp = await fetchPostIndustries();
  if (resp && resp.statusCode !== 200) {
    return [];
  }

  console.log("Industries API Response: ", resp,"industries api response");

  const range = INDUSTRIES.length - 1;
  const industryData = resp.data.map(
    (
      d: {
        // The new endpoint returns CategoryId as a string ("3"), even
        // though the legacy contract typed it as number. Widening the
        // union keeps both shapes valid; downstream callers already
        // wrap with Number(industry.id) where they need a numeric id.
        CategoryId: string | number;
        CategoryName: string;
        Url: string;
        CategoryIcon: string;
        // Three parallel count buckets returned in every category:
        //   productCount           → PCR (industrial products)
        //   PricetrendproductCount → Price Trend coverage
        //   mrrReportCount         → MCR reports
        // We pick exactly one based on the `kind` arg below.
        productCount: number;
        PricetrendproductCount: number;
        mrrReportCount: number;
        // CategoryImage / ShortDescription are also returned by the API
        // but currently unused on these listing surfaces — kept here
        // commented for future reference so we don't have to rediscover
        // the response shape.
        // CategoryImage?: string;
        // ShortDescription?: string;
      },
      // i: number
    ) => {
      const defaultIcon = INDUSTRIES[randInt(0, range)].icon;

      // Resolve the count source per the requested kind. Default branch
      // ("pcr") preserves legacy behavior for callers that don't pass an
      // arg (industrial-products-*, news-article-listings).
      // The `?? 0` guard keeps the rendered "X+ products" sane in case
      // the API ever returns null/undefined for a bucket.
      const rawCount =
        kind === "mrr"
          ? d.mrrReportCount
          : kind === "pt"
            ? d.PricetrendproductCount
            : d.productCount;

      return {
        id: d.CategoryId,
        name: d.CategoryName,
        // productCount: `${d.productCount}+ products`,
        productCount: `${rawCount ?? 0}+ products`,
        // icon: `/industrial-products-covered/${d.Url}.webp`,
        icon: d.CategoryIcon ? d.CategoryIcon : defaultIcon,
        alt: "No Image Avaialble",
        // isActive: i === 0 ? true : false,
        isActive: false,
      };
    },
  );

  if (resp.statusCode === 200) {
    return industryData;
  } else return [];
}

export async function loadProducts(
  body: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  if (!params) return;

  // const resp = await fetchProducts(params as Record<string, string | number>);
  const resp = await fetchPostProducts(params, body, signal);
  if (!resp && resp.statusCode) {
    return { statusCode: 0, message: message, err: resp };
  }
  if (resp.statusCode === 200 && resp.data && resp.data.length > 0) {
    const products = resp.data.map((product: API_PRODUCT_TYPE) => ({
      id: product.ProductID,
      name: product.Name,
      industryId: product.CategoryID,
      link: `/${product.Url}`,
    }));

    return {
      statusCode: 200,
      products,
      totalPages: resp.totalPages,
      totalItems: resp.totalItems,
    };
  } else return { statusCode: 0, message: message, err: resp };
}

export async function loadPostProducts(params: ApiParams, body: ApiBody) {
  // const resp = await fetchProducts(params as Record<string, string | number>);
  try {
    const resp = await fetchPostProducts(params, body);
    const { statusCode, totalPages, data } = resp;
    if (statusCode === 200 && data.length > 0) {
      const ok = true;
      const products = data.map((product: API_PRODUCT_TYPE) => ({
        id: Number(product.ProductID),
        name: product.Name,
        link: `/${product.Url}`,
      }));

      return { ok, products, totalPages };
    } else return { ok: true, products: [], totalPages: 1 };
  } catch (error) {
    console.log("Error fetching products: ", error);
    return { ok: false, message: "Error fetching products:" };
  }
}

export async function generatePageMetaData(pageSlug: string, body?: ApiBody) {
  const response = await fetchMetadataFromAPI(pageSlug, body);

  const seoData = response.data;

  // Return metadata structure (you can expand this to include any additional fields as needed)// Fetch metadata using the service client
  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
  };
}

export async function generate404Metadata() {
  const apiBody = {
    slug: "pagenotfound",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Page Not Found",
    description: seoData.MetaDescription || "Page Not Found",
    alternates: {
      canonical: seoData.CanonicalUrl || "/pagenotfound",
    },
    keywords: seoData.MetaKeywords || "Page Not Found",
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags || null,
      breadcrumb: seoData.BreadCrumb || "Page Not Found",
    },
  };
}

export const pageSeoData = cache(
  async (body: ApiBody, params?: ApiParams, signal?: AbortSignal) => {
    try {
      const response = await fetchSeoData(body, params, signal);
      const isErrorCase =
        response === null || response?.statusCode !== 200 || !response?.data;

      if (isErrorCase) {
        return null;
      }

      return response;
    } catch (err) {
      console.log(err);
      return null;
    }
  },
);
export const pageH1Text = async (
  body: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) => {
  try {
    const response = await fetchSeoData(body, params, signal);
    const isErrorCase =
      response === null ||
      response?.statusCode !== 200 ||
      !response?.data ||
      response.data.page_name === null ||
      response.data.page_name === undefined;

    if (isErrorCase) {
      return null;
    }

    return response.data.page_name;
  } catch (err) {
    console.log(err);
    return null;
  }
};

export const isUserLoggedIn = async () => {
  try {
    const resp = await axios.get("/api/auth");
    console.log("Vinayak running isUserLoggedIn function");
    if (resp && resp.data) {
      const { isLoggedIn } = resp.data;
      return isLoggedIn;
    }
    return false;
  } catch (error) {
    // Handle errors that might occur during the API call
    console.error("Error during the API call:", error);
    return false; // Return false in case of an error
  }
};

// export async function generatePageMetaDataViaAPi(
//   // fn: (pageSlug) => Promise<unknown>,
//   pageSlug: string,
//   body?: ApiBody
// ) {
//   const seoData = await fetchMetadataFromAPI(pageSlug, body);

//   // Return metadata structure (you can expand this to include any additional fields as needed)// Fetch metadata using the service client
//   return {
//     title: seoData.MetaTitle,
//     description: seoData.MetaDescription,
//     alternates: {
//       canonical: seoData.CanonicalUrl,
//     },
//     keywords: seoData.MetaKeywords,
//     robots: {
//       index: !!seoData.IsIndex,
//       follow: !!seoData.IsFollow,
//     },
//     other: {
//       "meta-tags": seoData.MetaTags,
//       breadcrumb: seoData.BreadCrumb,
//     },
//   };
// }
