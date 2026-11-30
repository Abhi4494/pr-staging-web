/**
 * /dpw-2026-procurement-resource-claight — standalone contact page with its
 * own header/footer (no PR chrome; see the (dpw) route-group layout).
 *
 * COPY of /napes-2026-procurement-resource-claight (2026-08-19, user brief:
 * "create a copy of the napes route in the (dpw) folder ... change anything
 * in the new copy from napes to dpw").
 *
 * What changed vs. the napes original:
 *   1. Route group: (napes) → (dpw).
 *   2. Sections are FORKED into ./_components/ instead of importing the
 *      shared @/components/ui/sections/get-in-touch/* set. Deliberate: those
 *      files are still rendered by the live napes page, so renaming anything
 *      inside them from napes → dpw would have changed napes too. A local
 *      fork is what "a copy" means here, and it matches the sibling /dpw
 *      page's own page-local _components/ convention.
 *   3. Hero assets now live under /public/dpw-2026-procurement-resource-claight/
 *      (byte copies of the napes ones for now — see ./_components/Hero.tsx;
 *      the real DPW logo has not been supplied yet and drops in as a plain
 *      file replace, no code change).
 *   4. The form posts to the DEDICATED DPW lead endpoint
 *      (admin/auth/store-contact-dpw via src/lib/dpw/api.ts) instead of the
 *      QR-scan endpoint the napes page uses, so leads from this campaign are
 *      bucketed as inquiryType "dpw". See ./_components/ContactForm.tsx.
 *   5. Metadata title/description re-worded for DPW; robots noindex/nofollow
 *      is CARRIED OVER unchanged (this is a QR/campaign landing surface, not
 *      an organic-search page).
 */
import type { Metadata } from "next";
// Page-local forks (see note 2 above) — NOT the shared get-in-touch set.
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import SidePanel from "./_components/SidePanel";
import ContactForm from "./_components/ContactForm";
import Footer from "./_components/Footer";

export async function generateMetadata(): Promise<Metadata> {
  return {
    // OLD (napes): title: "Napes 2026 Procurement Resource Claight"
    title: "DPW 2026 Procurement Resource Claight",
    description:
      "Contact our procurement experts for tailored market intelligence, pricing data and supply chain insights. We respond within 24 hours.",
    // Campaign/QR surface — kept out of the index exactly like napes.
    robots: {
      index: false,
      follow: false,
    },
  };
}

// OLD (napes): export default function GetInTouchPage()
export default function DpwLandingPage() {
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
