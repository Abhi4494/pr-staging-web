import React from "react";
import { AlertTriangle } from "lucide-react";

type Props = {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

function ConfirmationDialog({ isOpen, onConfirm, onCancel }: Props) {
  const dialogRef = React.useRef<HTMLDivElement | null>(null);

  // Focus trap for confirmation dialog
  React.useEffect(() => {
    if (!isOpen || !dialogRef.current) return;

    const dialogElement = dialogRef.current;

    // Get all focusable elements within the dialog
    const getFocusableElements = () => {
      return dialogElement.querySelectorAll<HTMLElement>(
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

    // Focus first element when dialog opens
    const focusableElements = getFocusableElements();
    if (focusableElements.length > 0) {
      setTimeout(() => {
        focusableElements[0].focus();
      }, 100);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed z-[100] top-0 left-0 w-full h-full bg-black/80 flex items-center justify-center">
      <div
        ref={dialogRef}
        className="bg-white rounded-xl shadow-2xl p-6 mx-4 max-w-md w-full"
      >
        <div className="flex flex-col items-center text-center">
          <div className="bg-orange-100 rounded-full w-14 h-14 flex items-center justify-center mb-4">
            <AlertTriangle className="text-orange-500" size={28} />
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Discard Changes?
          </h3>

          <p className="text-gray-600 mb-6">
            You have unsaved changes in the form. Are you sure you want to close? All your changes will be lost.
          </p>

          <div className="flex gap-3 w-full">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 bg-purple-1 text-white rounded-lg hover:bg-purple-2 transition font-medium"
            >
              Discard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationDialog;
