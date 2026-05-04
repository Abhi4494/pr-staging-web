/**
 * Dashboard layout — admin / internal tooling shell.
 *
 * Lives OUTSIDE (site) on purpose:
 *   - No PR_Header / PR_Footer
 *   - No analytics / GTM / Webmaster scripts (admins shouldn't be tracked
 *     in marketing analytics, and chunk weight stays small)
 *   - No counter / categories fetches
 *   - Provides its OWN <body> (root layout returns just <html>{children}</html>)
 *
 * If admin ever needs auth gating, sidebar, breadcrumbs, etc., add them here
 * — this is the boundary.
 */
export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <body className="antialiased">
      <main className="min-h-screen">{children}</main>
    </body>
  );
}
