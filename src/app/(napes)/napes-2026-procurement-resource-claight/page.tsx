/**
 * /napes-2026-procurement-resource-claight page — standalone contact page with its own header/footer.
 * Root PR_Header and PR_Footer are hidden via layout.tsx.
 */
import type { Metadata } from "next";
import Header from "@/components/ui/sections/get-in-touch/Header";
import Hero from "@/components/ui/sections/get-in-touch/Hero";
import SidePanel from "@/components/ui/sections/get-in-touch/SidePanel";
import ContactForm from "@/components/ui/sections/get-in-touch/ContactForm";
import Footer from "@/components/ui/sections/get-in-touch/Footer";

// export const revalidate = 300;
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Napes 2026 Procurement Resource Claight",
    description:
      "Contact our procurement experts for tailored market intelligence, pricing data and supply chain insights. We respond within 24 hours.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function GetInTouchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <Hero />

      {/* Page body — matches HTML: max-width 1080px, grid 300px + 1fr, gap 52px, padding 52px */}
      <div className="w-full max-w-[1080px] mx-auto px-[52px] pt-[52px] pb-[80px] grid grid-cols-[300px_1fr] gap-[52px] tab-lg:grid-cols-1 tab-lg:px-[20px] tab-lg:pt-[32px] tab-lg:pb-[60px] tab-lg:gap-[32px]">
        <div className="tab-lg:order-2">
          <SidePanel />
        </div>
        <div className="tab-lg:order-1">
          <ContactForm />
        </div>
      </div>

      <Footer />
    </div>
  );
}
