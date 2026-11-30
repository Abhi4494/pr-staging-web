import { useEffect } from "react";

type Callback = () => void;

export default function useOutsideClick<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  onOutsideClick: Callback,
  onInsideClick?: Callback
) {
  useEffect(() => {
    // This function handles clicks outside the element
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onOutsideClick();
      }
    }

    // This function handles clicks inside the element
    function handleClickInside(event: MouseEvent) {
      if (ref.current && ref.current.contains(event.target as Node)) {
        onInsideClick?.();
      }
    }
    
    // This function handles focus out (focus leaving the element)
    function handleFocusOut(event: FocusEvent) {
      if (ref.current && !ref.current.contains(event.relatedTarget as Node)) {
        onOutsideClick();
      }
    }

    // This function handles focus in (focus entering the element)
    function handleFocusInside(event: FocusEvent) {
      if (ref.current && ref.current.contains(event.target as Node)) {
        onInsideClick?.();
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("pointerdown", handleClickInside);
    document.addEventListener("focusout", handleFocusOut, true);
    document.addEventListener("focusin", handleFocusInside, true);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("pointerdown", handleClickInside);
      document.removeEventListener("focusout", handleFocusOut, true);
      document.removeEventListener("focusin", handleFocusInside, true);
    };
  }, [ref, onOutsideClick, onInsideClick]);
}
