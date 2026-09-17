import { wrapTagWithContainer, isArrayValidAndNotEmpty } from "@/utils/helpers";
import type { Author } from "@/lib/author/api";
import type { LatestNewsItem } from "@/lib/price-trends/api.sever";
import DemoBanner, { type DemoStat } from "./DemoBanner";
import DemoSectionNav, { type DemoNavTab } from "./DemoSectionNav";
import DemoLatestDevelopments from "./DemoLatestDevelopments";
import DemoHistorical from "./DemoHistorical";
import DemoOverviewSections, { buildOverviewChunks } from "./DemoOverviewSections";
import DemoSpecs from "./DemoSpecs";
import DemoRelatedInsights from "./DemoRelatedInsights";
import DemoEnquireCard from "./DemoEnquireCard";
import ProductFaqs from "@/components/ui/sections/price-trend-products/ProductFaqs";
import AuthorsSection from "@/components/ui/common/AuthorsSection";
import SubscriptionPlans from "@/components/ui/sections/price-trends/SubscriptionPlans";
import type { API_ProductFaqs } from "@/interfaces";

export type PriceTrendDemoData = {
  productName: string;
  heading: string;
  breadcrumbLabel?: string;
  metaDescription: string;
  categoryName: string;
  modifiedDate: string;
  url: string;
  ptTableData: string;
  analyticsDescription: string;
  otherDescription: string;
  priceTrendProductDetail: Record<string, unknown> | null;
  historicalPriceTrend: Record<string, string>[];
  productFaqs: API_ProductFaqs[];
  pcrReportList: Record<string, string>[];
  mcrReportList: Record<string, string>[];
  articleList: Record<string, string>[];
  latestNews: LatestNewsItem[];
  authors: Author[] | null;
};

export default function PriceTrendDemoPage({ data }: { data: PriceTrendDemoData }) {
  const {
    productName,
    heading,
    breadcrumbLabel,
    metaDescription,
    categoryName,
    modifiedDate,
    url,
    ptTableData,
    analyticsDescription,
    otherDescription,
    priceTrendProductDetail,
    historicalPriceTrend,
    productFaqs,
    pcrReportList,
    mcrReportList,
    articleList,
    latestNews,
    authors,
  } = data;

  const pricerequestHref = url
    ? `/resource-center/${url}-price-trends/pricerequest`
    : "/price-trends";

  const ptTableHtml = wrapTagWithContainer(ptTableData || "", "table");
  const analyticsHtml = wrapTagWithContainer(analyticsDescription || "", "table");

  const overviewChunks = buildOverviewChunks(otherDescription);
  const anchoredChunks = overviewChunks.filter((c) => c.id && c.label);

  const regionCount = isArrayValidAndNotEmpty(
    (priceTrendProductDetail as Record<string, unknown[]>)?.country_region as unknown[],
  )
    ? ((priceTrendProductDetail as Record<string, unknown[]>).country_region as unknown[]).length
    : 0;
  const reportCount = pcrReportList.length + mcrReportList.length;

  const stats: DemoStat[] = [
    historicalPriceTrend.length > 0
      ? { label: "Historical Data Points", value: String(historicalPriceTrend.length), icon: "historical" }
      : null,
    regionCount > 0
      ? { label: "Regions Covered", value: String(regionCount), icon: "regions" }
      : null,
    reportCount > 0
      ? { label: "Related Reports", value: String(reportCount), icon: "reports" }
      : null,
    modifiedDate ? { label: "Last Updated", value: modifiedDate, icon: "updated" } : null,
  ].filter(Boolean) as DemoStat[];

  const navTabs: DemoNavTab[] = [
    ptTableData ? { id: "pt-latest-trend", label: "Latest Price Trend", icon: "trend" } : null,
    latestNews.length > 0
      ? { id: "pt-latest-news", label: "Latest Developments", icon: "news" }
      : null,
    analyticsDescription
      ? { id: "pt-regional-overview", label: "Regional Overview", icon: "globe" }
      : null,
    historicalPriceTrend.length > 0
      ? { id: "pt-historical", label: "Historical Trends", icon: "history" }
      : null,
    ...anchoredChunks.map((c) => ({
      id: c.id as string,
      label: c.label as string,
      icon: "overview" as const,
    })),
    priceTrendProductDetail
      ? { id: "pt-specs", label: "Specifications", icon: "specs" }
      : null,
    productFaqs.length > 0
      ? { id: "pt-faqs", label: "Key Questions", icon: "faq" }
      : null,
    reportCount > 0 || articleList.length > 0
      ? { id: "pt-related", label: "More Insights", icon: "related" }
      : null,
  ].filter(Boolean) as DemoNavTab[];

  return (
    <div className="bg-white">
      <DemoBanner
        productName={productName}
        heading={heading}
        breadcrumbLabel={breadcrumbLabel}
        summaryLine={metaDescription}
        authors={authors}
        modifiedDate={modifiedDate}
        stats={stats}
        pricerequestHref={pricerequestHref}
      />

      <DemoSectionNav tabs={navTabs} pricerequestHref={pricerequestHref} />

      <div className="stn-pad-x py-8 md:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <aside className="lg:col-start-2 lg:row-start-1">
            {/* `lg:top-20` (80px) clears the sticky section-nav bar above it
                (~56px tall) with room to spare — it was `lg:top-6` (24px),
                which is SHORTER than the nav bar, so once both were stuck the
                nav bar (z-20, opaque) sat on top and hid the first ~30px of
                this card underneath it. */}
            <div className="lg:sticky lg:top-20">
              <DemoEnquireCard productName={productName} pricerequestHref={pricerequestHref} />
              {categoryName ? (
                <p className="mt-4 text-center text-xs text-gray-2">
                  Category: <span className="text-purple-1 font-medium">{categoryName}</span>
                </p>
              ) : null}
            </div>
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1 space-y-8">
            {ptTableData ? (
              <div
                id="pt-latest-trend"
                className="price-trend-analytic-description scroll-mt-28"
                dangerouslySetInnerHTML={{ __html: ptTableHtml }}
              />
            ) : null}
            <DemoLatestDevelopments items={latestNews} productName={productName} />
            {analyticsDescription ? (
              <div
                id="pt-regional-overview"
                className="price-trend-analytic-description scroll-mt-28"
                dangerouslySetInnerHTML={{ __html: analyticsHtml }}
              />
            ) : null}
          </div>
        </div>
      </div>

      <div className="stn-pad-x py-10 space-y-12">
        <DemoHistorical productName={productName} items={historicalPriceTrend} />
        <DemoOverviewSections chunks={overviewChunks} />
        <DemoSpecs productName={productName} detail={priceTrendProductDetail} />
        <DemoRelatedInsights pcr={pcrReportList} mcr={mcrReportList} articles={articleList} />
      </div>

      <div id="pt-faqs" className="scroll-mt-28">
        <ProductFaqs
          productName={productName}
          faqs={productFaqs}
          heading={`${productName} Price Trends — Key Questions Answered`}
        />
      </div>

      <AuthorsSection authors={authors} className="bg-gray-1 py-10" />

      <SubscriptionPlans url={url || undefined} />
    </div>
  );
}
