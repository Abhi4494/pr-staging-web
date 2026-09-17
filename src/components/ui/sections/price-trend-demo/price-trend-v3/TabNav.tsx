const TABS = [
  { label: "Historical Price Trends", href: "#historical" },
  { label: "Product Overview", href: "#overview" },
  { label: "Methodology", href: "#methodology" },
  { label: "Schedule a demo", href: "#demo" },
  { label: "Other Reports", href: "#reports" },
];

export default function TabNav() {
  return (
    <nav className="sticky top-20 z-10 rounded-xl bg-white border border-gray-4 p-2 mb-16 shadow-[0_1px_3px_rgba(0,0,0,0.1)] overflow-x-auto">
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <a
            key={tab.label}
            href={tab.href}
            className="font-medium text-sm text-gray-6 rounded-lg px-4 py-2 hover:bg-gray-1 hover:text-purple-1 transition-colors whitespace-nowrap"
          >
            {tab.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
