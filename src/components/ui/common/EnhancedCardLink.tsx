"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type EnhancedCardLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  loaderSize?: "sm" | "md" | "lg";
  overlayColor?: string;
};

function EnhancedCardLink({
  href,
  children,
  className = "",
  loaderSize = "md",
  overlayColor = "bg-black/30",
}: EnhancedCardLinkProps) {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  const loaderSizes = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-14 h-14 border-4",
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsNavigating(true);

    // Navigate after showing the loader
    setTimeout(() => {
      router.push(href);
    }, 100);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`relative block ${className}`}
    >
      {/* Card content */}
      {children}

      {/* Loader overlay */}
      {isNavigating && (
        <div
          className={`
            absolute inset-0 z-50 flex items-center justify-center
            ${overlayColor} backdrop-blur-[2px]
            rounded-[inherit] transition-opacity duration-200
            animate-fade-in
          `}
        >
          {/* Circular spinner */}
          <div
            className={`
              ${loaderSizes[loaderSize]}
              border-white/30 border-t-white
              rounded-full animate-spin
            `}
          />
        </div>
      )}
    </Link>
  );
}

export default EnhancedCardLink;
