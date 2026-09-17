import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-purple-1 to-dark-purple-1 text-white px-6 md:px-12 py-16 md:py-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center gap-2 text-sm text-purple-lg mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="size-4" />
          <Link href="/resource-center" className="hover:text-white transition-colors">
            Resource Center
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-white">1,3-Butadiene</span>
        </div>

        <div className="max-w-5xl">
          <h1 className="font-bold text-3xl md:text-5xl leading-tight">
            1,3-Butadiene Price Trend Analysis 2026: Market Insights, Supply Demand
            Analysis, Latest News, Price Drivers &amp; Historical Prices
          </h1>
          <p className="text-purple-lg text-lg leading-8 mt-6 max-w-4xl">
            Track 1,3-butadiene prices, regional market movements, supply-demand signals,
            historical trends and procurement insights across key global markets.
          </p>
          <div className="flex flex-wrap items-center gap-5 mt-8">
            <div className="flex items-center gap-3">
              <img
                src="https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Freport-author%2Fprofile_image-1781681463727-129408886-Udeesha-Tomar.jpg&w=96&q=75"
                alt="Udeesha Tomar"
                className="size-11 rounded-full object-cover"
              />
              <span className="text-sm">Written By Udeesha Tomar</span>
            </div>
            <Link
              href="#contact"
              className="font-bold text-sm bg-white text-purple-2 rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
            >
              Enquire for the latest 1,3-Butadiene price
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
