"use client";

/**
 * ThankYouPopup — confirmation overlay shown after a successful submit on
 * /dpw-2026-procurement-resource-claight.
 *
 * ADDED 2026-08-19 (user brief: "in the dpw-2026 form the user is redirected
 * to thank you page after completing the form .. instead of redirecting show
 * the popup just like we are doing in the /dpw route").
 *
 * BEFORE: this page inherited FormProviderV2's default `redirectTo`
 * (THANK_YOU_ROUTE = "/thank-you"), so a successful submit navigated the
 * visitor away to the site-wide thank-you page — which carries the full PR
 * site chrome (PR_Header / PR_Footer). That is exactly wrong for a QR /
 * campaign landing surface: this route deliberately renders its OWN header
 * and footer (it lives in the chrome-less (dpw) route group), so the redirect
 * dumped the visitor out of the campaign and into the main site mid-flow.
 * The fix is redirectTo={null} on the provider + this on-page overlay.
 *
 * Page-local FORK of ../../dpw/_components/DpwThankYouPopup.tsx — same
 * structure, copy and behaviour, restyled to THIS page's design tokens rather
 * than /dpw's:
 *   - heading font: Lora (var(--font-lora)) instead of Poppins, matching the
 *     h3 on this page's ContactForm card and the h1 in Hero;
 *   - accent purple #7847DC (this page's button/focus colour) instead of
 *     /dpw's #7951BD;
 *   - close (×) icon inlined as an SVG instead of importing CloseIcon from
 *     ../../dpw/_components/DpwIcons, so this page's component tree stays
 *     self-contained (same fork rationale as every other component in this
 *     folder — /dpw is a LIVE sibling page and must be free to change without
 *     dragging this campaign surface along with it).
 *
 * The z-index (110) sits above this page's own content. NOTE: the site-wide
 * cookie-consent bar renders at z-index 9999 and can therefore still overlap
 * this overlay — a known, pre-existing conflict on /dpw as well.
 */
import { useEffect } from "react";
import Btn from "@/components/ui/common/Btn";

export default function ThankYouPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    // Dimmed backdrop — click anywhere outside the card to dismiss.
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#101124]/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Thank you"
    >
      <div
        // stopPropagation so a click INSIDE the card doesn't hit the backdrop
        // handler above and close it.
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[380px] rounded-[18px] bg-white p-8 text-center shadow-2xl"
      >
        {/* Close (×) */}
        <Btn
          type="button"
          onClick={onClose}
          aria-label="Close"
          pressScale={0.9}
          className="absolute right-4 top-4 rounded-full p-1 text-[#9a9a9a] transition hover:bg-[#f0ebfa] hover:text-black cursor-pointer"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </Btn>

        {/* Green check badge */}
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F8F0]">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 text-[#1F9D5B]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m5 13 4 4L19 7" />
          </svg>
        </span>

        <h3
          className="mt-5 text-[24px] font-bold text-black"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          Thank You!
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#555]">
          We&apos;ve received your message and will get back to you shortly.
        </p>

        <Btn
          type="button"
          onClick={onClose}
          pressScale={0.97}
          className="mt-6 w-full rounded-[9px] bg-[#7847DC] py-3 text-[14.5px] font-semibold text-white transition-all duration-200 hover:bg-[#6535c8] cursor-pointer"
        >
          Close
        </Btn>
      </div>
    </div>
  );
}
