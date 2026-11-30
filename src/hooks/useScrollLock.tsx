import { useEffect } from "react";

export default function useScrollLock(isOpen: boolean) {
  useEffect(() => {
    if (isOpen) {
      // Prevent scroll and preserve scrollbar gutter to avoid layout shift
      document.body.style.overflow = "hidden";
      document.documentElement.style.scrollbarGutter = "stable";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.scrollbarGutter = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.scrollbarGutter = "";
    };
  }, [isOpen]);
}
