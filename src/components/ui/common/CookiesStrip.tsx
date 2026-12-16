"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

function CookiesStrip() {
  const [isVisible, setIsVisible] = useState(true);

  // Check if cookie consent already exists
  useEffect(() => {
    const cookieConsent = getCookie("cookie-consent");
    if (cookieConsent === "accepted") {
      setIsVisible(false); // Hide the banner if the user has accepted cookies
    }
  }, []);

  // see note 1
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("cookie-banner-visibility", { detail: { visible: isVisible } })
    );
  }, [isVisible]);

  // Function to get a cookie by name
  const getCookie = (name: string): string | undefined => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
    return undefined;
  };

  // Function to set a cookie
  const setCookie = (name: string, value: string, days: number) => {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
  };

  // Handle "Accept" button click
  const handleAcceptCookies = () => {
    setCookie("cookie-consent", "accepted", 365); // Cookie will expire in 365 days
    setIsVisible(false); // Hide the banner
  };

  // Handle "Reject" button click (optional, you can adjust this as needed)
  const handleRejectCookies = () => {
    setCookie("cookie-consent", "rejected", 365);
    setIsVisible(false); // Hide the banner
  };

  if (!isVisible) return null; // If the consent is already given, don't show the banner

  // a11y: aria-label promotes this <section> to a named "region" landmark so its
  // content is contained by a landmark (axe "region" rule, moderate) — 2026-07-13
  return (
    <section
      aria-label="Cookie consent"
      className="sticky bottom-0 z-9999 cookie-consent"
    >
      <div
        style={{ boxShadow: "0 -10px 42px 12px rgba(0, 0, 0, 0.41)" }}
        className="@container bg-white stn-pad-x py-3" /* Old: py-4 md:py-6 */
      >
        {/* 2026-12-16 (see note 2): everything is LEFT-aligned and compact so nothing reaches the LiveChat bubble (bottom-right). Old: <div className="flex flex-wrap xl:justify-center gap-6 lg:gap-10 xl:gap-20"> (a 250px right-padding attempt was dropped: not responsive) */}
        <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-6">
          <div className="flex">
            <p className="text-black-2 my-auto text-sm md:text-base">
              This website uses cookies to improve your experience. By clicking
              “Accept” you are agreeing to our{" "}
              <Link href={"/privacy-policy"} className="text-blue-1 underline capitalize">
                Privacy Policy.
              </Link>
            </p>
          </div>
          <div className="h-fit flex flex-col sm:flex-row gap-2 sm:gap-3 font-semibold text-sm">
            <button
              className="bg-purple-1 hover:bg-purple-2 text-white rounded-lg px-4 py-1.5"
              onClick={handleAcceptCookies}
            >
              Accept
            </button>
            <button
              className="border border-gray-2 hover:border-purple-2 text-black-2 hover:text-purple-1 rounded-lg px-4 py-1.5"
              onClick={handleRejectCookies}
            >
              Reject All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CookiesStrip;

/* NOTES
[1] `cookie-banner-visibility` custom event (2026-09-10): FloatingNav's FAB is
    `fixed bottom-5 left-5` and this banner is `sticky bottom-0`, so when a
    user scrolls past 200px without yet accepting/rejecting cookies, the FAB
    paints on top of the "Accept" button (see FloatingNav.tsx note 1). This
    fires on mount and on every isVisible change (init check, accept, reject)
    so FloatingNav can hide itself while the banner is actually showing.
[2] LiveChat overlap (2026-12-16): the third-party chat bubble (fixed, bottom-right, stacked above this strip) painted over
    Reject All / Accept on wide screens and tiny phones. Fix = layout only: text + buttons are left-aligned (no centring), the
    strip is compact (py-3, small buttons), and below `sm` the two buttons stack vertically at the left. The right side is left
    free for the bubble at every width. Old sizes: py-4 md:py-6, px-5 py-3 buttons, xl:justify-center.
*/
