import { useEffect } from "react";

type Callback = () => void;

export default function useOutsideClickV3<T extends HTMLElement>(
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

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("pointerdown", handleClickInside);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("pointerdown", handleClickInside);
    };
  }, [ref, onOutsideClick, onInsideClick]);
}
