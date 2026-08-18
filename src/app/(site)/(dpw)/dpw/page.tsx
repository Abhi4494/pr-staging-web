/**
 * /dpw — standalone marketing page ("Procurement Resource | Claight —
 * Procurement Intelligence, Decoded"), built 1:1 from the Figma file
 * "Latest materials" (screenshot evidence: dummy/dpw-figma/tile-01..15).
 *
 * Surface notes:
 *   - Lives in the (dpw) route group → its own header/footer, no PR chrome
 *     (same pattern as (websearch)).
 *   - ALL page content is static (src of truth: _components/content.ts) →
 *     the route is fully static at build time (best-possible TTFB/LCP
 *     posture; text-based LCP, zero CLS sources, no images). Forms POST
 *     client-side to the contact-us API (temporary target per brief).
 *   - Client JS: DpwHeader (mobile menu), DpwAutoContactModal (Contact Us
 *     modal auto-opened on every load/refresh — QR landing behaviour) and
 *     the two FormProviderV2 forms — everything else is server-rendered.
 *
 * SEO: basic metadata only for now — index/noindex decision deferred per
 * user ("decide later", 2026-08-18). Revisit before ship.
 */
import type { Metadata } from "next";
import DpwHeader from "./_components/DpwHeader";
// Auto-open Contact Us modal — greets the visitor on EVERY load/refresh
// (QR-scan landing behaviour, like napes; 2026-08-18 brief).
import DpwAutoContactModal from "./_components/DpwAutoContactModal";
import DpwHero from "./_components/DpwHero";
import WhyChooseUs from "./_components/WhyChooseUs";
import FlagshipSolutions from "./_components/FlagshipSolutions";
import DigitalSolutions from "./_components/DigitalSolutions";
import PlatformsSection from "./_components/PlatformsSection";
import AiEngineSection from "./_components/AiEngineSection";
import TestimonialBand from "./_components/TestimonialBand";
import DpwFooter from "./_components/DpwFooter";

export const metadata: Metadata = {
  // Title mirrors the Figma frame's own page title.
  title: "Procurement Resource | Claight - Procurement Intelligence, Decoded",
  description:
    "Every sourcing call, decision ready before you make it. Verified trade data, purpose-built AI, and global procurement analysts combined into one engine for procurement leaders.",
};

export default function DpwPage() {
  // Pure composition — every section owns its own background + container.
  return (
    <>
      <DpwHeader />
      <DpwHero />
      <WhyChooseUs />
      <FlagshipSolutions />
      <DigitalSolutions />
      <PlatformsSection />
      <AiEngineSection />
      <TestimonialBand />
      <DpwFooter />
      {/* Contact modal, auto-open on every page open/refresh (QR landing). */}
      <DpwAutoContactModal />
    </>
  );
}
