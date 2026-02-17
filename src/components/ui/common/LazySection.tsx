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
}

/**
 * LazySection - Defers rendering of below-the-fold sections
 * Uses IntersectionObserver to render children only when near viewport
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
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // If IntersectionObserver not supported, render immediately
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [rootMargin]);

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
