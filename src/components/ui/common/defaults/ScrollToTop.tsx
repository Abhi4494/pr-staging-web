"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

interface Props {
  slug?: string;
  flag?: boolean;
}

export default function ScrollToTop({ slug = "", flag = false }: Props) {
  const pathname = usePathname();
  const includePathName = flag ? pathname : "";

  useEffect(() => {
    // Scroll the window to the top every time the route changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // you can use 'smooth' if you prefer
    });
  }, [slug, includePathName]);

  return null;
}
