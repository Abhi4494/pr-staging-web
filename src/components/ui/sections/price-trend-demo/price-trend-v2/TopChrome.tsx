import Link from "next/link";

// Dark utility strip + white sticky header — pixel-matched to the Figma
// export's <div class="text-white text-xs py-2 px-4"> + <header> pair.
export default function TopChrome() {
  return (
    <>
      <div className="ptv2-mono text-white text-xs py-2 px-4 bg-dark-purple-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <span className="font-medium text-purple-lg">
            Price Intelligence Platform · Updated Sep 2026
          </span>
          <div className="flex items-center gap-3 text-purple-lg">
            <Link href="#contact" className="hover:text-white transition-colors">
              Europe
            </Link>
            <span className="text-purple-2">·</span>
            <Link href="#contact" className="hover:text-white transition-colors">
              USA/Canada
            </Link>
            <span className="text-purple-2">·</span>
            <Link href="#contact" className="hover:text-white transition-colors">
              APAC
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-gray-4">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-purple-1 to-purple-2">
              <span className="text-white text-xs font-bold">PR</span>
            </div>
            <span className="ptv2-sans font-semibold text-sm text-foreground">
              Procurement Resource
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-6">
            <Link href="#price-trends" className="hover:text-purple-1 transition-colors">
              Price Trends
            </Link>
            <Link href="#analysis" className="hover:text-purple-1 transition-colors">
              Analysis
            </Link>
            <Link href="#product-info" className="hover:text-purple-1 transition-colors">
              Product Info
            </Link>
            <Link href="#reports" className="hover:text-purple-1 transition-colors">
              Reports
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="#enquire"
              className="hidden sm:inline-flex items-center text-sm px-3 py-1.5 rounded-lg hover:bg-purple-50 transition-colors text-purple-1 border border-purple-1"
            >
              Enquire Now
            </Link>
            <Link
              href="#sample"
              className="inline-flex items-center text-sm text-white px-3 py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity bg-gradient-to-br from-purple-1 to-purple-2"
            >
              Free Sample
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
