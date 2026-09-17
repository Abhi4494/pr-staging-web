import Hero from "./Hero";
import LatestNews from "./LatestNews";
import PriceChart from "./PriceChart";
import RegionalPriceTable from "./RegionalPriceTable";
import RegionalMarketAnalysis from "./RegionalMarketAnalysis";
import ProductOverview from "./ProductOverview";
import GeographicCoverage from "./GeographicCoverage";
import RelatedReports from "./RelatedReports";
import Faqs from "./Faqs";
import Sidebar from "./Sidebar";
import ContactCta from "./ContactCta";
import Footer from "./Footer";

// Static, pixel-matched replica of the Figma prototype at
// https://spice-poll-97219380.figma.site/#pricing — content is the same
// "1,3-Butadiene" demo data the prototype ships, not live API data. See the
// route's page.tsx for why this lives outside the real resource-center tree.
export default function PriceTrendsV2Page() {
  return (
    <div className="ptv2-sans min-h-screen bg-white">
      {/* see note 1 */}
      <Hero />
      <LatestNews />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-14 grid md:grid-cols-[1fr_300px] gap-10">
        <div className="space-y-14 min-w-0">
          <section>
            <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
              <div>
                <h2 className="ptv2-sans text-2xl font-bold mb-1 text-foreground">
                  Price Trend Chart (2026)
                </h2>
                <p className="text-sm text-gray-6">
                  Monthly 1,3-Butadiene price movement across key markets. USD/MT.
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-4 text-purple-1 border border-[#c4b5fd]">
                Jan – Jul 2026
              </span>
            </div>
            <PriceChart />
          </section>

          <RegionalPriceTable />
          <RegionalMarketAnalysis />
          <ProductOverview />
          <GeographicCoverage />
          <RelatedReports />
          <Faqs />
        </div>

        <Sidebar />
      </main>

      <ContactCta />
      <Footer />
    </div>
  );
}

/* NOTES
[1] TopChrome (dark utility strip + sticky header) removed 2026-09-17 when
    this page moved from the standalone /price-trends-v2 route to
    /resource-center/v2 (see that route's page.tsx note 1) — the real site
    header now renders above it via PublicChrome, so TopChrome would have
    doubled up. TopChrome.tsx is kept on disk, unused, as the rollback path.
*/
