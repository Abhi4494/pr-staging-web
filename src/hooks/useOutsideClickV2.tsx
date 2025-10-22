import { useEffect } from "react";

type Callback = () => void;

export function useOutsideClickV2<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  onOutsideClick: Callback
) {

  useEffect(() => {
    // This function handles clicks outside the element
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      console.log(ref.current && ref.current.contains(event.target as Node));
      if (ref.current && ref.current.contains(event.target as Node)) {
        return;
      } else {
        onOutsideClick();
        return;
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [ref, onOutsideClick]);
}

// import { RefObject, useEffect } from "react";

// export function useOutsideClickV2<T extends HTMLElement>(
//   ref: RefObject<T | null>,
//   handler: (event: MouseEvent | TouchEvent | FocusEvent | PointerEvent) => void
// ) {
//   useEffect(() => {
//     const listener = (
//       event: MouseEvent | TouchEvent | FocusEvent | PointerEvent
//     ) => {
//         const target = event.target as Node;
//         console.log(target);
//       if (ref.current && ref.current.contains(target)) {
//         console.log("iff");
//         return;
//       } // inside click/focus, ignore
//       else {
//         console.log("else");
//         handler(event);
//       }
//     };

//     // document.addEventListener("pointerdown", listener);
//     document.addEventListener("mousedown", listener);
//     document.addEventListener("focusin", listener);
//     document.addEventListener("focusout", listener);

//     return () => {
//       document.removeEventListener("mousedown", listener);
//       document.removeEventListener("focusin", listener);
//       document.removeEventListener("focusout", listener);
//     };
//   }, [ref, handler]);
// }
