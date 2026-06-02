import { fetchMCRReportCommonDetails } from "@/lib/mcr/api";
import { buildHreflangAlternates, type LanguageVersion } from "@/lib/mcr/lang";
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

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  // hreflang alternates (2026-06-02): same language_versions[] the [slug]
  // layout folds into alternates.languages, but with THIS tab appended to every
  // per-language URL so each tab page's hreflang set points at the matching tab
  // in every language (in lockstep with the tab canonical). buildHreflangAlternates
  // composes via pathForReport → EN variants get `/reports/{slug}/{tab}`, non-EN
  // get `/{lang}/reports/{slug}/{tab}`. Conditional spread → omit `languages`
  // entirely when the API returned no translations ("skip when empty", matching
  // the [slug] layout).
  const hreflangLanguages = buildHreflangAlternates(
    seoData.language_versions as LanguageVersion[] | undefined,
    baseUrl,
    tab,
  );

  return {
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical: `${seoData.CanonicalUrl}/${tab}`,
      // OLD (preserved per memory rule): alternates had only `canonical`.
      ...(hreflangLanguages ? { languages: hreflangLanguages } : {}),
    },
  };
}

async function TabLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default TabLayout;
