import PriceTrendContainer from "@/components/ui/sections/price-trend-center/PriceTrendContainer";
import { API_Category, API_Req_Params } from "@/interfaces";
import { fetchCategoryDetails } from "@/lib/category-detail/api";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const response = await pageData({
    body: {
      url: slug,
    },
  });
  if (response === null) return;

  const { seoData } = response;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Procurement Resource",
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
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

const pageData = cache(async (args: API_Req_Params) => {
  try {
    const industryResponse = await fetchCategoryDetails(args);
    const isIndustryErrorCase =
      industryResponse === null ||
      industryResponse?.statusCode !== 200 ||
      !industryResponse?.data ||
      Object.values(industryResponse.data).length === 0;

    if (isIndustryErrorCase) {
      return null;
    }

    const {
      CategoryId,
      CategoryName: name,
      CategoryImage: image,
      Description: description,
      BreadCrumb: breadcrumb,
    } = industryResponse.data as API_Category;

    const {
      PriceMetaTitle: MetaTitle,
      PriceMetaDescription: MetaDescription,
      PriceIsFollow: IsFollow,
      PriceIsIndex: IsIndex,
      PriceMetaKeywords: MetaKeywords,
      PriceCanonicalUrl: CanonicalUrl,
      PriceBreadCrumb: BreadCrumb,
      PriceMetaTags: MetaTags,
    } = industryResponse.data as API_Category;

    const body = {
      product_type: "price-trend",
      category_id: String(CategoryId),
      search_text: "",
    };
    // const params = {
    //   page: 1,
    //   limit: 500,
    // };
    // const priceTrendProductResponse = await loadProducts(body, params);

    // // // Handle error case for pcrReportsResponse
    // const isPriceTrendProductErrorCase =
    //   priceTrendProductResponse === undefined ||
    //   priceTrendProductResponse === null ||
    //   priceTrendProductResponse.statusCode !== 200 ||
    //   !Array.isArray(priceTrendProductResponse.products) ||
    //   priceTrendProductResponse.products.length === 0;

    return {
      ok: true,
      package: { name, image, description, breadcrumb },
      body,
      seoData: {
        MetaTitle,
        MetaDescription,
        IsFollow,
        IsIndex,
        MetaKeywords,
        CanonicalUrl,
        BreadCrumb,
        MetaTags,
      },
      // productsData: isPriceTrendProductErrorCase
      //   ? []
      //   : priceTrendProductResponse.products,
    };
  } catch (err) {
    console.log(err);
    return null;
  }
});

async function PriceTrendProducts({ params }: UrlParams) {
  const { slug } = await params;

  const response = await pageData({
    body: {
      url: slug,
    },
  });

  if (!response) {
    notFound();
  }

  return (
    <>
      <PriceTrendContainer response={response} slug={slug} />
    </>
  );
}

export default PriceTrendProducts;
