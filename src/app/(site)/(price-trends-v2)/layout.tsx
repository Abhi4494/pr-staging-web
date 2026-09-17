/**
 * (price-trends-v2) layout — standalone Figma-replica surface (mirrors the
 * (dpw) route-group pattern: no PR_Header / PR_Footer; inherits <html>/<body>
 * + fonts/analytics from the (site) root layout).
 *
 * The page ships its OWN top bar, header and footer, pixel-matched to the
 * Figma prototype at https://spice-poll-97219380.figma.site/#pricing, so the
 * real site chrome (PublicChrome) must stay out of this tree — it would
 * duplicate the header/footer and clash with the dark theme.
 */
export default function PriceTrendsV2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="relative min-h-screen">{children}</div>;
}
