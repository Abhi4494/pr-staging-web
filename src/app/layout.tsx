/**
 * PASSTHROUGH ROOT LAYOUT — renders NO <html> / <body>, only `children`.
 *
 * 2026-08-26 — why this file exists (and why it is empty)
 * ------------------------------------------------------
 * The root-layout split earlier the same day DELETED this file so that each
 * top-level route group could own its own <html> (that is what let the
 * localized tree at /{lang}/... finally serve a real `lang` attribute in
 * view-source instead of a hardcoded "en").
 *
 * Deleting it cost us `src/app/not-found.tsx` — the GLOBAL not-found that
 * catches URLs matching NO route at all (e.g. /admin/author, /a/b/c). Next
 * refuses to build a root-level not-found.tsx when there is no root layout
 * above it ("not-found.tsx doesn't have a root layout"), so the branded
 * ErrorPage was replaced by Next's built-in plain 404.
 *
 * This file brings the branded 404 back WITHOUT re-breaking `lang`:
 *   - It satisfies Next's "every page needs a root layout" rule, so
 *     src/app/not-found.tsx is legal again.
 *   - It renders no markup of its own, so the FIRST element in the output is
 *     still the <html> emitted by whichever group layout handles the request:
 *       src/app/(site)/layout.tsx                            → lang="en"
 *       src/app/(lang)/language_pages/[lang_code]/layout.tsx → lang={lang_code}
 *       src/app/(dashboard)/layout.tsx                       → lang="en"
 *       src/app/not-found.tsx                                → lang="en"
 *     Each of those still emits a complete document; nothing about the
 *     localized `lang` fix changes.
 *
 * Yes, Next's convention is that the root layout owns <html>/<body>. A
 * passthrough is deliberate and was verified end-to-end (dev + prod build):
 * no "Missing <html> and <body> tags in the root layout" warning is emitted,
 * every tree renders exactly one <html>/<body>, and the localized pages keep
 * their correct lang/dir in the raw HTML.
 *
 * SIDE EFFECT — an improvement, not a regression: with a root layout present
 * again, Next's `isNavigatingToNewRootLayout()` sees the SAME root layout on
 * both sides of an EN↔lang link, so those navigations are soft (RSC) again
 * instead of the full page reloads the split had introduced. React 19 treats
 * <html>/<body> as host SINGLETONS — they are never destroyed/recreated, only
 * re-acquired with new attributes — so swapping between the two group layouts
 * just updates lang/dir/class on the existing document element.
 *
 * DO NOT put <html>, <body>, globals.css, fonts, metadata or viewport in here.
 * Anything rendered at this level would appear on EVERY tree and would once
 * again make the localized <html> unreachable. Keep it a passthrough.
 *
 * The pre-split original (which DID render <html lang="en">) is preserved at
 * dummy/old-code/2026-08-26/root-layout-split/app__layout.tsx.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
