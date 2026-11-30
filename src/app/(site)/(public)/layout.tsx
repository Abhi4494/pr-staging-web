/**
 * Public layout — header + footer for every consumer-facing EN page.
 *
 * 2026-08-26 (root-layout split): the entire body of this layout was extracted
 * into `src/components/layout/PublicChrome.tsx` so the localized tree — which
 * had to move OUT of this group to get its own root layout, see
 * src/app/(lang)/language_pages/[lang_code]/layout.tsx — can render the exact
 * same header/main/footer without a fork. This file is now a thin adapter;
 * PublicChrome carries the full history (2026-05-04 fetch-hoisting note,
 * 2026-05-25 FloatingNav deferral, the commented OLD bodies).
 *
 * Rendered output is unchanged.
 *
 * Admin / napes / dpw / websearch surfaces don't render this layout, so they
 * still skip the counter/categories fetch entirely.
 */
import PublicChrome from "@/components/layout/PublicChrome";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <PublicChrome>{children}</PublicChrome>;
}
