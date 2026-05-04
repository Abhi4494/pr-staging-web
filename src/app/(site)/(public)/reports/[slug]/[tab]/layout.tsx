import { fetchMCRReportCommonDetails } from "@/lib/mcr/api";
import { Children } from "@/types";

interface Props {
  children: Children;
}

interface Params {
  params: Promise<{ slug: string; tab: string }>;
}

export async function generateMetadata({ params }: Params) {
  const { slug, tab } = await params;

  const body = {
    url: slug,
  };
  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchMCRReportCommonDetails(body);

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;
  if (!seoData) return;

  return {
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical: `${seoData.CanonicalUrl}/${tab}`,
    },
  };
}

async function TabLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default TabLayout;
