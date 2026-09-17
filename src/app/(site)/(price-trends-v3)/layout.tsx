/**
 * (price-trends-v3) layout — standalone Flowstep-replica surface (mirrors the
 * (price-trends-v2) route-group pattern: no PR_Header / PR_Footer; inherits
 * <html>/<body> + fonts/analytics from the (site) root layout).
 *
 * The page ships its OWN top bar, header and footer, matching the
 * Flowstep-generated "Screen 1" design, so the real site chrome
 * (PublicChrome) must stay out of this tree.
 */
export default function PriceTrendsV3Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="relative min-h-screen">{children}</div>;
}
