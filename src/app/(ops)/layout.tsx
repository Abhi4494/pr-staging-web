/**
 * Ops layout — internal utilities (cache revalidation, future maintenance tools).
 *
 * Lives OUTSIDE (site) and (dashboard) on purpose:
 *   - No PR_Header / PR_Footer (this is staff-only tooling, not a UX surface)
 *   - No analytics / GTM / Webmaster scripts (admin actions shouldn't be tracked)
 *   - No counter / categories / head-script fetches (zero API hits per request)
 *   - Provides its OWN <body> (root layout returns just <html>{children}</html>)
 *
 * Why a separate group from (dashboard): (dashboard) is reserved for future
 * customer-facing dashboard surfaces (subscriber portal, saved searches, etc.).
 * Ops tooling has different access patterns (rare, internal-only, no chrome
 * needed) and benefits from staying isolated so future dashboard styling does
 * not bleed in.
 */
export default function OpsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <body className="antialiased">
      <main className="min-h-screen">{children}</main>
    </body>
  );
}
