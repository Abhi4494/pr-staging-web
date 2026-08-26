"use client";

// ─────────────────────────────────────────────────────────────────────────────
// PopupModalV2 — 2026-08-25
//
// Modal SHELL for <PopupFormV2 />: dimmed overlay, body scroll-lock, Esc-to-
// close, backdrop-click-to-close, and a focus trap. The gradient header (with
// its own X button) lives inside PopupFormV2 itself, so this shell renders no
// chrome of its own — deliberately, because the EMR modal's close button sits
// ON the coloured header bar rather than floating over the card corner like the
// legacy ../index.tsx shell does.
//
// The legacy shell (../index.tsx / RenderPopUp) is untouched and still drives
// request-customisation / ask-an-analyst / inquiry-before-buying. This is a
// second, independent shell so a caller that already owns an `isOpen` boolean
// (e.g. the resource-center "Download Free Sample" CTA) can mount it directly.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PopupFormV2, { PopupFormV2Config } from "./PopupFormV2";

export interface PopupModalV2Props {
  /** Caller-owned open state. The modal renders nothing when false. */
  isOpen: boolean;
  onClose: () => void;
  config: PopupFormV2Config;
  ProductId?: string;
  ReportId?: string;
  resourceName?: string;
  resourceCategory?: string;
  apiEndPoint?: string;
  /** Extra classes on the card wrapper (e.g. to widen it on a specific route). */
  containerClassName?: string;
}

function PopupModalV2({
  isOpen,
  onClose,
  config,
  ProductId,
  ReportId,
  resourceName,
  resourceCategory,
  apiEndPoint,
  containerClassName = "",
}: PopupModalV2Props) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  // 2026-08-25 — Portal gate. `document` doesn't exist during SSR, so the portal
  // can only be created after the first client render. Rendering null on the
  // server keeps markup identical on both passes (no hydration mismatch) and
  // costs nothing: the modal is closed on first paint anyway.
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // PopupFormV2 calls closeForm(true) from both its header X and its thank-you
  // Close button. This shell has no discard-confirmation step, so the flag is
  // simply ignored and every path closes.
  const handleCloseForm = useCallback(() => {
    onClose();
  }, [onClose]);

  // Body scroll-lock + Esc handler. `scrollbarGutter: stable` keeps the page
  // from shifting sideways when the scrollbar disappears (CLS guard — same
  // treatment the legacy ../index.tsx shell applies).
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousGutter = document.body.style.scrollbarGutter;
    document.body.style.overflow = "hidden";
    document.body.style.scrollbarGutter = "stable";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.scrollbarGutter = previousGutter;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Focus trap — keeps Tab cycling inside the card while it's open, and moves
  // focus into the card on mount so keyboard users land in the form.
  useEffect(() => {
    if (!isOpen || !cardRef.current) return;

    const card = cardRef.current;
    const getFocusable = () =>
      card.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Small delay so the DOM (and the lazily-hydrated country picker) is ready.
    const focusTimer = window.setTimeout(() => {
      const focusable = getFocusable();
      if (focusable.length > 0) focusable[0].focus();
    }, 100);

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen || !isMounted) return null;

  // 2026-08-25 — PORTALLED TO <body>.
  //
  // Why: this modal is mounted from deep inside PriceCarousel's sticky right
  // column, which sits under Swiper wrappers that carry `transform`. A
  // transformed ancestor becomes the containing block for `position: fixed`
  // descendants AND opens a new stacking context — so before this change the
  // overlay was sized/positioned against that column instead of the viewport,
  // and its `z-[9999]` was scoped INSIDE that context, losing to the site
  // header (`.header { position: relative; z-index: 100 }` in
  // pr_header/header.module.css). Net effect: the popup rendered clipped and
  // *underneath* the header.
  //
  // createPortal moves the DOM node to <body>, outside every transformed
  // ancestor, so `fixed inset-0` is genuinely viewport-sized and z-[9999]
  // competes at the root — it now covers the header with no need to scroll the
  // header out of view or touch the header's own z-index.
  //
  // OLD (preserved per repo rule "never delete old code") — non-portalled
  // return, with the scroll container on the CARD instead of the overlay:
  //   return (
  //     <div
  //       className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
  //       role="dialog" aria-modal="true"
  //       onMouseDown={(event) => {
  //         if (event.target === event.currentTarget) onClose();
  //       }}
  //     >
  //       <div ref={cardRef}
  //         className={`max-h-[calc(100dvh-2rem)] w-full max-w-[520px] overflow-y-auto scrollbar-hide ${containerClassName}`}>
  //         <PopupFormV2 ... />
  //       </div>
  //     </div>
  //   );
  return createPortal(
    <div
      // SCROLL OWNER = the overlay, not the card (2026-08-25 feedback). The card
      // is left at natural height so a tall form scrolls the dimmed backdrop
      // with it, exactly like a normal page scroll — instead of trapping a
      // second scrollbar inside the white card. `overscroll-contain` stops that
      // scroll from chaining to the (locked) body behind it.
      className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label={`${config.title} — ${config.subtitle}`}
      // onMouseDown (not onClick) so a drag that STARTS inside the card and ends
      // on the backdrop — e.g. selecting text in a field — doesn't close it.
      // Tested against cardRef rather than `event.target === event.currentTarget`
      // because the centring wrapper below is now an intermediate element, so
      // backdrop clicks no longer land on the overlay itself.
      onMouseDown={(event) => {
        if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
          onClose();
        }
      }}
    >
      {/* `min-h-full` + centring: the card is vertically centred while it fits,
          and falls back to top-aligned-and-scrollable once it's taller than the
          viewport (plain `items-center` would clip its top edge instead). */}
      <div className="pv-overlay-pad flex min-h-full items-center justify-center p-4">
        <div
          ref={cardRef}
          // 2026-08-26 — WIDER ON DESKTOP ONLY (user spec): the heading is a single
          // ellipsised line now, and at 425px a full report name
          // ("Raw Sugar Manufacturing Plant Project Report") was being cut on a
          // 1440px screen where there is plenty of room. 560px lets a typical
          // full name render whole; ≤1023px (tab-lg and down) keeps the 425px
          // card unchanged, since narrow viewports have no spare width and the
          // ellipsis is the intended behaviour there.
          // NOTE: `tab-lg` is a MAX-width variant in this repo (see the
          // @custom-variant block in globals.css), so the bare class is the
          // desktop value and the variant is the small-screen override.
          // OLD (preserved per repo rule "never delete old code"):
          //   max-w-[425px]
          className={`w-full max-w-[560px] tab-lg:max-w-[425px] ${containerClassName}`}
        >
          <PopupFormV2
            config={config}
            ProductId={ProductId}
            ReportId={ReportId}
            resourceName={resourceName}
            resourceCategory={resourceCategory}
            apiEndPoint={apiEndPoint}
            closeForm={handleCloseForm}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default PopupModalV2;
