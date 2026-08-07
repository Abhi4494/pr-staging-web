/**
 * Websearch layout — full-screen search overlay surface.
 * No header / footer. Inherits <body> + analytics from (site).
 *
 * Kept deliberately bare so any future search UI (modal, command-palette,
 * full-screen results) doesn't fight a public chrome it never wanted.
 */
export default function WebsearchLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // min-h-screen: guarantees at least a full-viewport surface even before any
  //   results render. (Historically this was a band-aid for SearchModal being
  //   position:absolute/out-of-flow, which collapsed this <main> to 0 height
  //   and broke the site-wide `sticky bottom-0` cookie strip. SearchModal is
  //   in normal flow since 2026-08-07 — its results now size <body> for real —
  //   but min-h-screen stays as a harmless floor for short/empty states.)
  // relative: positioning context for any absolutely-anchored search UI (e.g.
  //   SearchModal's close button), so future overlays stay predictable.
  return <main className="relative min-h-screen">{children}</main>;
}
