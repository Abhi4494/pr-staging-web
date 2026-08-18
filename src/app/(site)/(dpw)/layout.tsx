/**
 * DPW layout — standalone marketing/landing surface (mirrors the (websearch)
 * route-group pattern: no PR_Header / PR_Footer; inherits <body> + analytics
 * from (site)).
 *
 * The /dpw page ships its OWN header + footer (built from the Figma design
 * "Latest materials" → "Procurement Resource | Claight – Procurement
 * Intelligence, Decoded"), so the site chrome must stay out of this tree.
 *
 * Fonts: the design's headings use a geometric sans (Poppins), not the
 * site-wide Lora serif. Poppins is loaded HERE (not in the root layout) so
 * only /dpw pays the font bytes; exposed as --font-poppins on the wrapper
 * div, consumed by the page's heading utilities.
 */
import { Poppins } from "next/font/google";
// Route-local CSS — ONLY the unlayered .font-poppins override (globals.css
// forces Lora on h1-h6 via an unlayered rule that Tailwind utilities can't
// beat; see the comment inside dpw.css).
import "./dpw/_components/dpw.css";

// Poppins — headings only for this surface. 600/700 cover the eyebrow/H1/H2
// weights seen in the design; body copy stays Inter (inherited from <html>).
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
  weight: ["500", "600", "700"],
});

export default function DpwLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // min-h-screen: full-viewport floor (same rationale as (websearch)/layout —
  //   keeps the site-wide sticky cookie strip anchored even on short states).
  // poppins.variable: cascades --font-poppins to every dpw component.
  return (
    <main className={`${poppins.variable} relative min-h-screen`}>
      {children}
    </main>
  );
}
