import React from "react";
import RequestCustomisation from "./RequestCustomisation";
import { SetState } from "@/types";
import AskOurAnalyst from "./AskOurAnalyst";
// 2026-08-25 — the shell's own X is gone: every popup body is now PopupFormV2,
// which carries its own close button inside the gradient header bar (EMR
// layout). Import commented rather than deleted, per repo rule, so restoring
// the old chrome is a one-line change.
// import { X } from "lucide-react";
import { createPortal } from "react-dom";
import InquiryBeforeBuying from "./InquiryBeforeBuying";
import ConfirmationDialog from "./ConfirmationDialog";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";

type Props = {
  popUpName: string;
  isOpen: boolean;
  setIsOpen: SetState<boolean>;
  apiEndPoint?: string;
  productId?: string;
  reportId?: string;
  resourceName?: string;
  resourceCategory?: string;
  /**
   * 2026-08-25 — trailing words appended to `resourceName` in the popup's
   * header heading, e.g. the PCR API's `HeadingForProductionCost` so the popup
   * reads "Sugar Production Cost Report" like the page's own H1. Optional:
   * omitted → the name renders on its own.
   */
  titleSuffix?: string;
};

const PopUpList = [
  {
    id: 1,
    popUpName: "request-customisation",
  },
  {
    id: 2,
    popUpName: "ask-an-analyst",
  },
  {
    id: 3,
    popUpName: "inquiry-before-buying",
  },
];

function RenderPopUp({
  popUpName,
  isOpen,
  setIsOpen,
  apiEndPoint,
  productId,
  reportId,
  resourceName,
  resourceCategory,
  titleSuffix,
}: Props) {
  const popupContainerRef = React.useRef<HTMLDivElement | null>(null);
  const [hasFilledFields, setHasFilledFields] = React.useState(false);
  const [showConfirmation, setShowConfirmation] = React.useState(false);

  // 2026-08-25 — Portal gate. `document` doesn't exist during SSR, so the
  // portal can only be created after the first client render. Rendering null on
  // the server keeps both passes identical (no hydration mismatch) and costs
  // nothing — the popup is closed on first paint anyway.
  const [isMounted, setIsMounted] = React.useState(false);
  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Effect to manage overflow and scroll-gutter
  React.useEffect(() => {
    if (isOpen) {
      // Prevent scrolling and apply scroll-gutter for stable scrollbar space
      document.body.style.overflow = "hidden";
      document.body.style.scrollbarGutter = "stable";
    } else {
      // Re-enable scrolling when popup is closed
      document.body.style.overflow = "";
      document.body.style.scrollbarGutter = "";
      // Reset form state tracking when popup closes
      setHasFilledFields(false);
      setShowConfirmation(false);
    }

    // Cleanup effect on component unmount or popup close
    return () => {
      document.body.style.overflow = "";
      document.body.style.scrollbarGutter = "";
    };
  }, [isOpen]);

  // Focus trap implementation
  React.useEffect(() => {
    // Disable focus trap when confirmation dialog is open
    if (!isOpen || !popupContainerRef.current || showConfirmation) return;

    const popupElement = popupContainerRef.current;

    // Get all focusable elements within the popup
    const getFocusableElements = () => {
      return popupElement.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      // If shift+tab on first element, focus last element
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
      // If tab on last element, focus first element
      else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    // Focus first element when popup opens
    const focusableElements = getFocusableElements();
    if (focusableElements.length > 0) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        focusableElements[0].focus();
      }, 100);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, showConfirmation]);

  // Callback to receive form data changes from child components
  const handleFormDataChange = React.useCallback((hasFilled: boolean) => {
    setHasFilledFields(hasFilled);
  }, []);

  // Handle close with confirmation check
  function handleClose(forceClose?:boolean) {
    const shouldForceClose = forceClose ?? false;
    if (hasFilledFields && !shouldForceClose) {
      setShowConfirmation(true);
    } else {
      setIsOpen(false);
    }
  }

  // Confirm close (discard changes)
  function handleConfirmClose() {
    setShowConfirmation(false);
    setIsOpen(false);
  }

  // Cancel close
  function handleCancelClose() {
    setShowConfirmation(false);
  }

  const isValidPopUp = PopUpList.some((popUp) => popUp.popUpName === popUpName);

  // Don't use outside click hook - we'll handle it manually with confirmation
  useOutsideClickV2(popupContainerRef, ()=>handleClose());

  if (popUpName === "") {
    return <></>;
  }

  return (
    <>
      {/* ────────────────────────────────────────────────────────────────────
          2026-08-25 — PORTALLED TO <body>, AND THE OVERLAY OWNS THE SCROLL.
          ────────────────────────────────────────────────────────────────────
          Same treatment already proven on ./v2/PopupModalV2.tsx:

          • createPortal — RenderPopUp is mounted deep inside the MCR / PCR page
            containers. Any ancestor carrying a `transform` becomes the
            containing block for `position: fixed` children AND opens a new
            stacking context, which sizes the overlay against that ancestor and
            scopes its z-index below the site header (`.header` is z-100).
            Moving the node to <body> makes `fixed inset-0` genuinely
            viewport-sized and lets z-[9999] compete at the root.

          • The SCROLL sits on the overlay, not the card, so a tall form scrolls
            the dimmed backdrop with it instead of trapping a second scrollbar
            inside the white card. `overscroll-contain` stops that scroll from
            chaining to the (locked) body behind it.

          OLD (preserved per repo rule "never delete old code" — restore this
          block, the `X` import above, and drop the portal below to go back):
            {isOpen && isValidPopUp && (
              <div className="fixed z-99 top-0 left-0 w-full h-full bg-black/70 flex items-center justify-center">
                <div
                  ref={popupContainerRef}
                  // 2026-06-08 — was a FIXED `h-[500px]`, which clipped the
                  // taller popup forms (RequestCustomisation et al. run
                  // ~560-620px) and forced an in-card scroll so not all fields
                  // were visible at once. Switched to content-driven height
                  // capped at the viewport (`max-h-[calc(100dvh-2rem)]`
                  // accounts for the `m-4` margin) so the card grows to fit ALL
                  // fields and only scrolls as a last resort on very short
                  // screens. Same look, just sized to content.
                  className="m-4 absolute max-h-[calc(100dvh-2rem)] overflow-y-auto scrollbar-hide rounded-2xl shadow-lg"
                >
                  <button
                    className="absolute bg-white right-1 top-1 border border-purple-1 rounded-full hover:scale-105 z-10"
                    onClick={() => handleClose()}
                    aria-label="Close popup"
                  >
                    <X color="var(--color-purple-1)" />
                  </button>
                  ...forms...
                </div>
              </div>
            )}
          ──────────────────────────────────────────────────────────────────── */}
      {isOpen &&
        isValidPopUp &&
        isMounted &&
        createPortal(
          <div className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain bg-black/70">
            {/* `min-h-full` + centring: the card is vertically centred while it
                fits, and falls back to top-aligned-and-scrollable once it is
                taller than the viewport (plain `items-center` would clip its
                top edge instead). */}
            <div className="pv-overlay-pad flex min-h-full items-center justify-center p-4">
              <div
                ref={popupContainerRef}
                // Width matches PopupModalV2 so all four popups are the same
                // card. No max-height / overflow here — the overlay scrolls.
                //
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
                className="w-full max-w-[560px] tab-lg:max-w-[425px]"
              >
                {popUpName === "request-customisation" && (
                  <RequestCustomisation
                    apiEndPoint={apiEndPoint}
                    ProductId={productId}
                    ReportId={reportId}
                    resourceName={resourceName}
                    resourceCategory={resourceCategory}
                    titleSuffix={titleSuffix}
                    closeForm={handleClose}
                    onFormDataChange={handleFormDataChange}
                  />
                )}
                {popUpName === "ask-an-analyst" && (
                  <AskOurAnalyst
                    apiEndPoint={apiEndPoint}
                    ProductId={productId}
                    ReportId={reportId}
                    resourceName={resourceName}
                    resourceCategory={resourceCategory}
                    titleSuffix={titleSuffix}
                    closeForm={handleClose}
                    onFormDataChange={handleFormDataChange}
                  />
                )}
                {popUpName === "inquiry-before-buying" && (
                  <InquiryBeforeBuying
                    apiEndPoint={apiEndPoint}
                    ProductId={productId}
                    ReportId={reportId}
                    resourceName={resourceName}
                    resourceCategory={resourceCategory}
                    titleSuffix={titleSuffix}
                    closeForm={handleClose}
                    onFormDataChange={handleFormDataChange}
                  />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={showConfirmation}
        onConfirm={handleConfirmClose}
        onCancel={handleCancelClose}
      />
    </>
  );
}

export default RenderPopUp;
