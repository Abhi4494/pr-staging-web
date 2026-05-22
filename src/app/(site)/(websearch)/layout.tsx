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
  // min-h-screen: SearchModal renders position:absolute (out of flow), so this
  //   <main> would otherwise collapse to 0 height, leaving the body shorter than
  //   the viewport. The site-wide cookie strip is `sticky bottom-0` and needs
  //   scrollable overflow below it to clamp to the viewport bottom — with no
  //   overflow it renders at the top. Forcing full viewport height gives the
  //   body the overflow it needs so the strip pins to the bottom here too.
  // relative: anchors SearchModal's `absolute` to this <main> rather than the
  //   viewport, so future in-flow search UI stays predictable.
  return <main className="relative min-h-screen">{children}</main>;
}
