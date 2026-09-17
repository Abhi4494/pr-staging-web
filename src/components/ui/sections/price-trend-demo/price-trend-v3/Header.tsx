import Link from "next/link";
import { ChevronDown, Linkedin, Phone, Search } from "lucide-react";

const NAV = [
  "Procurement Digital Tools",
  "Industries",
  "Services",
  "Market Insights",
  "Reports",
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      <div className="max-w-[1720px] mx-auto px-6 md:px-12 py-4 flex items-center gap-8">
        <img
          src="https://www.procurementresource.com/_next/image?url=%2Fpr_claight_logo_v2.webp&w=640&q=75"
          alt="Procurement Resource"
          className="h-10 w-auto"
        />
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-6 text-sm font-medium text-[#141414]">
          {NAV.map((item) => (
            <a key={item} href="#" className="flex items-center gap-1 hover:text-purple-1 transition-colors">
              {item}
              <ChevronDown className="size-4" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-dark-purple-1">
          <Linkedin className="size-5" />
          <Phone className="size-5" />
          <Search className="size-5" />
          <Link
            href="#"
            className="font-semibold text-sm text-purple-1 border border-purple-1 rounded-lg px-5 py-2 hover:bg-purple-1 hover:text-white transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
