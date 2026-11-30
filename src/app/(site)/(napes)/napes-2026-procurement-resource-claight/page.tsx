/**
 * /napes-2026-procurement-resource-claight page — standalone contact page with its own header/footer.
 * Root PR_Header and PR_Footer are hidden via layout.tsx.
 *
 * ⚠ RETIRED 2026-08-19 (user brief: "also down the napes url ... redirect
 * this route to our 404 not found page"). The campaign was superseded by
 * /dpw-2026-procurement-resource-claight, a full copy of this page living in
 * the (dpw) route group.
 *
 * HOW it is retired: a hard `if (true) notFound()` gate at the top of the
 * component, which is this repo's established pattern for intentionally dead
 * routes (see (public)/author/page.tsx and (public)/blogs/[slug]/page.tsx).
 * Chosen over deleting the folder or adding a next.config redirect because:
 *   - it returns a real HTTP 404, which is the correct status for a URL that
 *     should stop existing (a 3xx would keep passing signal to the target);
 *   - the entire page stays in the tree, so re-enabling it is a ONE-LINE
 *     change (delete the gate) — nothing to restore from git history;
 *   - it renders the shared 404 (src/app/(site)/not-found.tsx → ErrorPage),
 *     which is a self-contained full-screen card and so looks correct even
 *     inside this group's chrome-less <main> layout.
 *
 * The imports and the JSX below are intentionally LEFT IN PLACE and are
 * unreachable while the gate stands — do not "clean them up".
 */
import type { Metadata } from "next";
// Forced-404 gate — see the note above.
import { notFound } from "next/navigation";
import Header from "@/components/ui/sections/get-in-touch/Header";
import Hero from "@/components/ui/sections/get-in-touch/Hero";
import SidePanel from "@/components/ui/sections/get-in-touch/SidePanel";
import ContactForm from "@/components/ui/sections/get-in-touch/ContactForm";
import Footer from "@/components/ui/sections/get-in-touch/Footer";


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
  // RETIRED 2026-08-19 — the napes campaign URL now 404s; the live surface is
  // /dpw-2026-procurement-resource-claight. Delete this single line to bring
  // the page back exactly as it was.
  if (true) notFound();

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
