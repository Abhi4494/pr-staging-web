"use client";

import { useRef, useState, useEffect, ReactNode, ComponentType } from "react";

interface LazySectionProps {
  children: ReactNode;
  /** Fallback shown while section is not in viewport */
  fallback?: ReactNode;
  /** Root margin for intersection observer (default: "200px" - preload 200px before visible) */
  rootMargin?: string;
  /** Minimum height for placeholder to prevent layout shift */
  minHeight?: string;
  /** CSS class for the wrapper */
  className?: string;
  /** Time-based fallback in ms - render after this time even if not scrolled (default: 1000ms) */
  timeoutFallback?: number;
}

/**
 * LazySection - Defers rendering of below-the-fold sections
 * Uses IntersectionObserver to render children only when near viewport
 * Also supports time-based fallback for users who stay on page without scrolling
 * Reduces initial DOM size and defers JS execution for hidden sections
 *
 * Usage:
 * <LazySection minHeight="400px" fallback={<SectionSkeleton />}>
 *   <HeavySection />
 * </LazySection>
 */
export function LazySection({
  children,
  fallback = null,
  rootMargin = "200px",
  minHeight = "300px",
  className = "",
  // timeoutFallback = 1000, // OLD: 1s forced all lazy sections to render during peak hydration, causing ~2s of long tasks
  timeoutFallback = 10000, // NEW: 10s — lets IntersectionObserver handle it; only fires as a safety net
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) return;

    const element = ref.current;
    if (!element) return;

    let observer: IntersectionObserver | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const markVisible = () => {
      setIsVisible(true);
      if (observer) observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };

    // If IntersectionObserver not supported, render immediately
    if (typeof IntersectionObserver === "undefined") {
      markVisible();
      return;
    }

    // Intersection-based trigger: render when near viewport
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markVisible();
        }
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    observer.observe(element);

    // Time-based fallback: render after timeout even if not scrolled
    if (timeoutFallback > 0) {
      timeoutId = setTimeout(markVisible, timeoutFallback);
    }

    return () => {
      if (observer) observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [rootMargin, timeoutFallback, isVisible]);

  return (
    <div
      ref={ref}
      className={className}
      style={isVisible ? undefined : { minHeight }}
    >
      {isVisible ? children : fallback}
    </div>
  );
}

/**
 * Higher-order component for lazy loading entire components
 * Useful for dynamic imports combined with viewport detection
 */
export function withLazyLoading<P extends object>(
  Component: ComponentType<P>,
  options: Omit<LazySectionProps, "children"> = {}
) {
  return function LazyLoadedComponent(props: P) {
    return (
      <LazySection {...options}>
        <Component {...props} />
      </LazySection>
    );
  };
}

export default LazySection;
