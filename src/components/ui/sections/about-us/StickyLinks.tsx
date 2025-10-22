'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { label: "About Us", href: "#about-us-sec" },
  { label: "Our Commitment", href: "#commitment-sec" },
  { label: "Services We Offer", href: "#services-we-offer-sec" },
  { label: "Contact Us", href: "#need-solutions-sec" },
  { label: "Work With Us", href: "#work-with-us-sec" },
  { label: "Why Choose Us", href: "#why-choose-sec" },
];

const StickyLinks = () => {
  const pathname = usePathname();

  return (
    <section className="sticky top-0 z-50 bg-white border-b border-gray-1 mb-0 shadow-sm">
      <ul className="flex justify-between mx-auto px-2 md:px-8
        overflow-x-auto whitespace-nowrap max-w-full
        md:justify-between md:overflow-x-visible md:whitespace-normal
        scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        {NAV.map((nav) => {
          const isActive = pathname === nav.href;
          return (
            <li key={nav.label} className="flex-1">
              <Link
                href={nav.href}
                className={`
                  flex items-center justify-center h-16 w-full text-base  font-normal transition
                  ${isActive 
                    ? "text-purple-2 border-b-2 border-purple-1"
                    : "text-black border-b-2 border-transparent hover:text-purple-2 hover:border-b-2 hover:border-purple-1"
                  }
                `}
                style={{ minWidth: 120 }}
              >
                {nav.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default StickyLinks;