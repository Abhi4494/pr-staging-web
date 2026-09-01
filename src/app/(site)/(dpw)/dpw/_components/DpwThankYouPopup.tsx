"use client";

/**
 * DpwThankYouPopup — confirmation overlay shown after ANY successful form
 * submit on /dpw (both the auto-open Contact Us modal and the footer form),
 * per the 2026-08-18 brief ("after filling any form a thank you pop up
 * should be shown").
 *
 * Standalone overlay (not the site-wide /thank-you page) because this
 * surface has its own chrome — redirecting to /thank-you would drop the
 * visitor into the PR site shell mid-flow.
 */
import { useEffect } from "react";
import { CloseIcon } from "./DpwIcons";
import Btn from "@/components/ui/common/Btn";

export default function DpwThankYouPopup({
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
    // Dimmed backdrop — same tone as the contact modal (#101124 @ ~80%).
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#101124]/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Thank you"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[380px] rounded-xl bg-white p-8 text-center shadow-2xl"
      >
        {/* Close (×). */}
        <Btn
          type="button"
          onClick={onClose}
          aria-label="Close"
          pressScale={0.9}
          className="absolute right-4 top-4 rounded-full p-1 text-[#A8A3B3] transition hover:bg-[#F2F0F5] hover:text-[#1B1338]"
        >
          <CloseIcon className="h-4 w-4" />
        </Btn>

        {/* Green check badge. */}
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

        <h3 className="font-poppins mt-5 text-2xl font-bold text-[#1B1338]">
          Thank You!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6E687C]">
          We&apos;ve received your message and will get back to you shortly.
        </p>

        <Btn
          type="button"
          onClick={onClose}
          pressScale={0.97}
          className="mt-6 w-full rounded-lg bg-[#7951BD] py-3 text-sm font-semibold text-white transition hover:bg-[#543585]"
        >
          Close
        </Btn>
      </div>
    </div>
  );
}
