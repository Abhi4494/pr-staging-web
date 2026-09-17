import Header from "./Header";
import Hero from "./Hero";
import Sidebar from "./Sidebar";
import LatestDevelopment from "./LatestDevelopment";
import PriceTable from "./PriceTable";
import QuarterlyTrend from "./QuarterlyTrend";
import DatabaseCta from "./DatabaseCta";
import TabNav from "./TabNav";
import HistoricalTrends from "./HistoricalTrends";
import ProductOverview from "./ProductOverview";
import RegionalCoverage from "./RegionalCoverage";
import ProductionProcess from "./ProductionProcess";
import Methodology from "./Methodology";
import AuthorBio from "./AuthorBio";
import DemoContact from "./DemoContact";
import RelatedReports from "./RelatedReports";
import ConversionBand from "./ConversionBand";
import RelatedNews from "./RelatedNews";
import ClientsGridFull from "./ClientsGridFull";
import NewsletterBand from "./NewsletterBand";
import Footer from "./Footer";
import CookieBar from "./CookieBar";

// Static, standalone replica of the Flowstep-generated "Screen 1" design
// (long-form 1,3-Butadiene price-trend RD article) — own header/footer,
// demo content only, not wired to the price-trends API. See the route's
// page.tsx for why this lives outside the real resource-center tree.
export default function PriceTrendsV3Page() {
  return (
    <div className="bg-gray-1 text-foreground min-h-screen">
      <Header />
      <main>
        <Hero />
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-[minmax(0,1fr)_360px] gap-10 px-6 md:px-12 py-16">
          <article className="min-w-0">
            <LatestDevelopment />
            <PriceTable />
            <QuarterlyTrend />
            <DatabaseCta />
            <TabNav />
            <HistoricalTrends />
            <ProductOverview />
            <RegionalCoverage />
            <ProductionProcess />
            <Methodology />
            <AuthorBio />
            <DemoContact />
            <RelatedReports />
          </article>
          <Sidebar />
        </div>
        <ConversionBand />
        <RelatedNews />
        <ClientsGridFull />
        <NewsletterBand />
      </main>
      <Footer />
      <CookieBar />
    </div>
  );
}
