"use client";

import React, { useState, useEffect, useRef, useMemo, memo } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

type EnhancedTextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
};

// Helper function to extract text content from React children
const getTextContent = (node: React.ReactNode): string => {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    if (props.children) {
      return getTextContent(props.children);
    }
  }
  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }
  return "";
};

function EnhancedTextLinkComponent({
  href,
  children,
  className = "",
  icon,
  iconPosition = "right",
}: EnhancedTextLinkProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const [displayText, setDisplayText] = useState<string>("");
  const [showFlash, setShowFlash] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);

  // Track if this specific link was clicked (not just any navigation)
  const wasClicked = useRef(false);

  // Memoize text content extraction to avoid recalculating on every render
  const textContent = useMemo(() => getTextContent(children), [children]);

  // Typing speed in ms per character
  const typingSpeed = 30;
  // Calculate total typing duration
  const typingDuration = textContent.length * typingSpeed;
  // Navigation delay after typing completes (or max 1000ms total)
  const navigationDelay = Math.min(typingDuration + 200, 1000);

  // Reset state when pathname changes (new page loaded)
  useEffect(() => {
    setIsNavigating(false);
    setDisplayText("");
    setShowFlash(false);
    setTypingComplete(false);
    wasClicked.current = false;
  }, [pathname]);

  // Typing animation effect
  useEffect(() => {
    if (!isNavigating || !textContent || !wasClicked.current) return;

    // Reset display text and typing complete state
    setDisplayText("");
    setTypingComplete(false);

    // Type out text character by character
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= textContent.length) {
        setDisplayText(textContent.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setTypingComplete(true);
      }
    }, typingSpeed);

    return () => clearInterval(typeInterval);
  }, [isNavigating, textContent, typingSpeed]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Don't allow multiple clicks
    if (isNavigating) return;

    // Mark this link as clicked
    wasClicked.current = true;

    // Trigger flash animation
    setShowFlash(true);
    setIsNavigating(true);

    // Remove flash after animation
    setTimeout(() => {
      setShowFlash(false);
    }, 200);

    // Navigate after typing animation completes
    setTimeout(() => {
      router.push(href);
    }, navigationDelay);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`
        relative inline-flex items-center gap-2 overflow-hidden transition-all duration-200
        ${showFlash ? "animate-flash" : ""}
        ${className}
      `}
    >
      {/* Flash overlay */}
      {showFlash && (
        <span className="absolute inset-0 bg-white/40 animate-ping-once rounded" />
      )}

      {/* Icon (left position) */}
      {icon && iconPosition === "left" && (
        <span className={`flex-shrink-0 ${isNavigating ? "animate-pulse" : ""}`}>
          {icon}
        </span>
      )}

      {/* Text content - wrapper maintains constant width */}
      <span className="relative inline-block">
        {/* Invisible original text to maintain width */}
        <span className={isNavigating ? "invisible" : ""}>
          {children}
        </span>

        {/* Typing text overlay - positioned absolute to not affect width */}
        {isNavigating && textContent && wasClicked.current && (
          <span className="absolute left-0 top-0 whitespace-nowrap">
            {displayText}
            {/* Show "..." while typing OR pulsing after complete */}
            {displayText.length < textContent.length ? (
              <span className="animate-pulse">...</span>
            ) : typingComplete ? (
              <span className="animate-blink">...</span>
            ) : null}
          </span>
        )}
      </span>

      {/* Icon (right position) */}
      {icon && iconPosition === "right" && (
        <span className={`flex-shrink-0 ${isNavigating ? "animate-pulse" : ""}`}>
          {icon}
        </span>
      )}
    </Link>
  );
}

// Memoize component to prevent unnecessary re-renders from parent
const EnhancedTextLink = memo(EnhancedTextLinkComponent);

export default EnhancedTextLink;
