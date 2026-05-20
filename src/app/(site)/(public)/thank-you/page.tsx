import type { Metadata } from "next";
import ThankYou from "@/components/ui/sections/success/ThankYou";
import React from "react";

// SEO: this is a post-submission confirmation page with no standalone content
// value, so it's kept out of the index entirely (noindex, nofollow). The same
// directives are mirrored into the googleBot block + OG/Twitter cards.
const TITLE = "Thank You | Procurement Resource";
const DESCRIPTION =
  "Thank you for getting in touch with Procurement Resource. Your submission has been received and our team will get back to you shortly.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    siteName: "Procurement Resource",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Landing page users are redirected to after a successful form submission
// (excludes purchase/checkout flows and 1–2 field forms like the newsletter).
const ThankYouPage = () => {
  return (
    <div>
      <ThankYou />
    </div>
  );
};

export default ThankYouPage;
