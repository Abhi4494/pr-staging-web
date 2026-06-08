import React from "react";
import RequestCustomisation from "./RequestCustomisation";
import { SetState } from "@/types";
import AskOurAnalyst from "./AskOurAnalyst";
import { X } from "lucide-react";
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
}: Props) {
  const popupContainerRef = React.useRef<HTMLDivElement | null>(null);
  const [hasFilledFields, setHasFilledFields] = React.useState(false);
  const [showConfirmation, setShowConfirmation] = React.useState(false);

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
      {isOpen && isValidPopUp && (
        <div className="fixed z-99 top-0 left-0 w-full h-full bg-black/70 flex items-center justify-center">
          <div
            ref={popupContainerRef}
            // 2026-06-08 — was a FIXED `h-[500px]`, which clipped the taller
            // popup forms (RequestCustomisation et al. run ~560-620px) and
            // forced an in-card scroll so not all fields were visible at once.
            // Switched to content-driven height capped at the viewport
            // (`max-h-[calc(100dvh-2rem)]` accounts for the `m-4` margin) so
            // the card grows to fit ALL fields and only scrolls as a last
            // resort on very short screens. Same look, just sized to content.
            className="m-4 absolute max-h-[calc(100dvh-2rem)] overflow-y-auto scrollbar-hide rounded-2xl shadow-lg"
          >
            <button
              className="absolute bg-white right-1 top-1 border border-purple-1 rounded-full hover:scale-105 z-10"
              onClick={()=>handleClose()}
              aria-label="Close popup"
            >
              <X color="var(--color-purple-1)" />
            </button>
            <>
              {popUpName === "request-customisation" && (
                <RequestCustomisation
                  apiEndPoint={apiEndPoint}
                  ProductId={productId}
                  ReportId={reportId}
                  resourceName={resourceName}
                  resourceCategory={resourceCategory}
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
                  closeForm={handleClose}
                  onFormDataChange={handleFormDataChange}
                />
              )}
            </>
          </div>
        </div>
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
