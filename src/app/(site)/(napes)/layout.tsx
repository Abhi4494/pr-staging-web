/**
 * Napes layout — campaign / event landing surface.
 * No PR_Header, no PR_Footer, no main spacing.
 *
 * Why a bare <main>: the napes page renders its own custom header & footer
 * inside its own page tree. Inheriting (site)'s <body>/<head> is enough.
 *
 * Historical context: pre-route-groups, this surface lived under (public)
 * and used inline <style> to display:none the root header/footer. That hack
 * is no longer needed because (napes) skips (public) entirely.
 */
export default function NapesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <main>{children}</main>;
}
