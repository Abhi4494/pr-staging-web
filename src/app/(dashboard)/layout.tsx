/**
 * ROOT LAYOUT for the admin / internal tooling shell.
 *
 * Lives OUTSIDE (site) on purpose:
 *   - No PR_Header / PR_Footer
 *   - No analytics / GTM / Webmaster scripts (admins shouldn't be tracked in
 *     marketing analytics, and chunk weight stays small)
 *   - No counter / categories fetches
 *   - No <SiteShell> — it renders its own bare <body> with no <head>
 *
 * 2026-08-26 (root-layout split): `src/app/layout.tsx` was deleted so the
 * localized tree could own its own <html lang> (see
 * src/app/(lang)/language_pages/[lang_code]/layout.tsx for the full rationale).
 * That made every top-level group responsible for its own root layout, so this
 * file now renders <html> itself instead of inheriting it.
 *
 * If admin ever needs auth gating, sidebar, breadcrumbs, etc., add them here
 * — this is the boundary.
 *
 * NOTE: this group currently contains no pages (the in-repo admin tooling moved
 * to the standalone project-admin app 2026-07-07), so nothing renders through
 * here today. It is kept as the ready-made boundary for the next admin surface.
 */
import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";

export const metadata: Metadata = {
  title: "Procurement Resource",
  icons: { icon: "/fav.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // OLD (pre-split) — <html> came from src/app/layout.tsx, so this returned
  // only the <body>. Kept per the repo "do not delete old code" rule:
  //   return (
  //     <body className="antialiased">
  //       <main className="min-h-screen">{children}</main>
  //     </body>
  //   );
  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
