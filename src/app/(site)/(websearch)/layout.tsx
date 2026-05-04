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
  return <main>{children}</main>;
}
