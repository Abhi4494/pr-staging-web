"use client";

// ============================================================================
// TruncatableText + ReadMorePill — shared truncation tooltip primitives
// ----------------------------------------------------------------------------
// Two collaborating client components used by carousel/card sections where the
// client wants ALL of the text shown but the design only has room for a
// line-clamp. They reveal the full text on hover (desktop) / tap (mobile)
// without the layout-busting effect of just removing the clamp:
//
//   • TruncatableText — wraps an h3/p with a Tailwind line-clamp, detects
//     when the clamp is actually clipping, and when it is, becomes
//     interactive (hover/tap reveals the full text in a portaled tooltip).
//     If the text fits, no handlers / cursor / tooltip are attached.
//
//   • ReadMorePill — the discoverability affordance. A small purple chip
//     parents render at the bottom-right of a card whenever EITHER its
//     title or content is currently clipped (mobile users would otherwise
//     never realise the per-element hover exists). Acts as an alternative
//     trigger that shows the full title + content together.
//
// SHARED MECHANICS
//   • Tooltip is portaled into document.body so it escapes the parent's
//     overflow-hidden and Swiper/PtCarousel slide clipping.
//   • Position is recomputed on open, scroll (capture-phase so inner
//     scrollables — carousel tracks — fire too), and resize.
//   • Pointer-type-aware: onPointerEnter/Leave only act on `pointerType ===
//     "mouse"`, so mobile taps don't trip the hover branch and immediately
//     close the popup on the first tap.
//   • Outside-click + Escape close the tooltip.
//   • onOpenChange fires only on actual open↔close transitions (prev-ref
//     guard) — survives React strict-mode double-invokes — so parents can
//     reliably pause carousel autoplay while a tooltip is open.
// ============================================================================

import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { ChevronRight } from "lucide-react";

// ---------------------------------------------------------------------------
// TruncatableText
// ---------------------------------------------------------------------------
type TruncatableTextProps = {
  text: string;
  lineClamp: 1 | 4;
  className?: string;
  as: "h3" | "p";
  /** Fires only on real open↔close transitions (use to pause autoplay). */
  onOpenChange?: (open: boolean) => void;
  /** Fires when the element switches between clipped and not-clipped. */
  onTruncatedChange?: (truncated: boolean) => void;
};

export const TruncatableText: React.FC<TruncatableTextProps> = ({
  text,
  lineClamp,
  className = "",
  as,
  onOpenChange,
  onTruncatedChange,
}) => {
  // Ref to the clamped element — used for truncation detection AND for
  // computing tooltip placement via getBoundingClientRect.
  const triggerRef = useRef<HTMLElement | null>(null);

  // Whether the text is currently being clipped by the line-clamp. If false,
  // we skip attaching hover/click handlers (no tooltip needed).
  const [isTruncated, setIsTruncated] = useState(false);

  // Tooltip open state. Toggled by hover (desktop) or click (mobile).
  const [open, setOpen] = useState(false);

  // Computed tooltip position (page coords). `placeAbove` flips placement
  // below the trigger when there isn't enough room above.
  const [pos, setPos] = useState<{
    top: number;
    left: number;
    width: number;
    placeAbove: boolean;
  } | null>(null);

  // Guard for createPortal — document.body isn't available during SSR.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // ---- Truncation detection -----------------------------------------------
  // Re-check on resize (breakpoint / card-width changes flip truncation).
  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const check = () => {
      // -1 absorbs sub-pixel rounding so non-truncated text doesn't false-positive.
      setIsTruncated(el.scrollHeight - 1 > el.clientHeight);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  // Bubble truncation status up to parent (only on transitions).
  const prevTruncRef = useRef(isTruncated);
  useEffect(() => {
    if (prevTruncRef.current !== isTruncated) {
      onTruncatedChange?.(isTruncated);
      prevTruncRef.current = isTruncated;
    }
  }, [isTruncated, onTruncatedChange]);

  // ---- Tooltip position ---------------------------------------------------
  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Prefer placing tooltip above the trigger; if there isn't ~200px of
    // headroom above, flip it below instead.
    const placeAbove = rect.top > 200;
    setPos({
      top: placeAbove
        ? rect.top + window.scrollY
        : rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
      placeAbove,
    });
  }, []);

  // Recompute on open, scroll (in any scroll container), and resize.
  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onScroll = () => updatePosition();
    const onResize = () => updatePosition();
    // capture:true catches scroll on inner scrollables (e.g. Swiper /
    // PtCarousel scroll-snap track) so the tooltip follows the trigger
    // when the carousel auto-scrolls.
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [open, updatePosition]);

  // Notify parent only on actual open->close transitions.
  const prevOpenRef = useRef(open);
  useEffect(() => {
    if (prevOpenRef.current !== open) {
      onOpenChange?.(open);
      prevOpenRef.current = open;
    }
  }, [open, onOpenChange]);

  // Outside click / Escape closes the tooltip.
  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const lineClampClass = lineClamp === 1 ? "line-clamp-1" : "line-clamp-4";
  // cursor-help signals "more on hover" — only when there's actually more.
  const triggerClassName = `${className} ${lineClampClass} ${
    isTruncated ? "cursor-help" : ""
  }`;

  // Interaction handlers are only attached when text is actually clipped.
  // Pointer events distinguish mouse (hover-driven) from touch (tap-driven)
  // so mobile taps don't trip the hover branch and immediately re-close.
  const triggerProps = isTruncated
    ? {
        onPointerEnter: (e: React.PointerEvent) => {
          if (e.pointerType === "mouse") setOpen(true);
        },
        onPointerLeave: (e: React.PointerEvent) => {
          if (e.pointerType === "mouse") setOpen(false);
        },
        onClick: (e: React.MouseEvent) => {
          // Stop the parent carousel from interpreting the tap as a swipe.
          e.stopPropagation();
          setOpen((p) => !p);
        },
      }
    : {};

  // Render the trigger as the requested tag. Split rather than using a
  // dynamic Tag variable to keep the ref types correct.
  const trigger =
    as === "h3" ? (
      <h3
        ref={triggerRef as React.RefObject<HTMLHeadingElement>}
        className={triggerClassName}
        {...triggerProps}
      >
        {text}
      </h3>
    ) : (
      <p
        ref={triggerRef as React.RefObject<HTMLParagraphElement>}
        className={triggerClassName}
        {...triggerProps}
      >
        {text}
      </p>
    );

  return (
    <>
      {trigger}

      {mounted &&
        open &&
        isTruncated &&
        pos &&
        createPortal(
          <div
            role="tooltip"
            // Width matches the trigger so the tooltip visually "expands"
            // the same element. translateY shifts it above (or below) with
            // an 8px gap.
            style={{
              position: "absolute",
              top: pos.top,
              left: pos.left,
              width: pos.width,
              transform: pos.placeAbove
                ? "translateY(calc(-100% - 8px))"
                : "translateY(8px)",
              zIndex: 9999,
            }}
            className="bg-white border border-purple-1 rounded-md shadow-xl p-4 text-sm text-black-1 leading-relaxed"
          >
            {text}
          </div>,
          document.body,
        )}
    </>
  );
};

// ---------------------------------------------------------------------------
// ReadMorePill
// ---------------------------------------------------------------------------
// Width of the card-level tooltip popup. Right-aligned with the pill,
// horizontally clamped so it never escapes the viewport on narrow screens.
const PILL_TOOLTIP_WIDTH = 320;

type ReadMorePillProps = {
  title: string;
  content: string;
  onOpenChange?: (open: boolean) => void;
};

export const ReadMorePill: React.FC<ReadMorePillProps> = ({
  title,
  content,
  onOpenChange,
}) => {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{
    top: number;
    left: number;
    placeAbove: boolean;
  } | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Align tooltip's RIGHT edge to the pill's right edge, then clamp
  // horizontally so it never spills offscreen on narrow viewports.
  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let left = rect.right + window.scrollX - PILL_TOOLTIP_WIDTH;
    const minLeft = window.scrollX + 8;
    const maxLeft =
      window.scrollX + window.innerWidth - PILL_TOOLTIP_WIDTH - 8;
    left = Math.max(minLeft, Math.min(left, maxLeft));
    // Card tooltips are taller — need ~250px of headroom to place above.
    const placeAbove = rect.top > 250;
    setPos({
      top: placeAbove
        ? rect.top + window.scrollY
        : rect.bottom + window.scrollY,
      left,
      placeAbove,
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onScroll = () => updatePosition();
    const onResize = () => updatePosition();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [open, updatePosition]);

  // Open/close transition callback (autoplay pause hook for parents).
  const prevOpenRef = useRef(open);
  useEffect(() => {
    if (prevOpenRef.current !== open) {
      onOpenChange?.(open);
      prevOpenRef.current = open;
    }
  }, [open, onOpenChange]);

  // Outside click / Escape closes the tooltip.
  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        aria-expanded={open}
        aria-label="Read full description"
        // Pointer-type gate keeps mobile taps from triggering the hover branch.
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setOpen(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setOpen(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((p) => !p);
        }}
        className="inline-flex items-center gap-1 bg-purple-1 hover:bg-purple-2 text-white text-xs font-medium rounded-full px-3 py-1.5 transition cursor-pointer"
      >
        <span>Read more</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>

      {mounted &&
        open &&
        pos &&
        createPortal(
          <div
            role="tooltip"
            style={{
              position: "absolute",
              top: pos.top,
              left: pos.left,
              width: PILL_TOOLTIP_WIDTH,
              transform: pos.placeAbove
                ? "translateY(calc(-100% - 8px))"
                : "translateY(8px)",
              zIndex: 9999,
            }}
            className="bg-white border border-purple-1 rounded-lg shadow-xl p-5"
          >
            <h4 className="text-purple-1 font-medium text-base mb-2">
              {title}
            </h4>
            <p className="text-sm text-black-1 leading-relaxed text-justify">
              {content}
            </p>
          </div>,
          document.body,
        )}
    </>
  );
};
