import { fetchSeoData } from "@/lib/seo-data/api";
import { Children } from "@/types";

interface Props {
  children: Children;
}

export async function generateMetadata() {
  const apiBody = {
    page_name: "AllBlogs",
  };

  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchSeoData(apiBody);

  // const { price_trend_seo_data: seoData } = response.data;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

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
  };
}

function BlogListingLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default BlogListingLayout;
