// GLOBAL not-found — the branded 404 for URLs that match NO route in the app
// (e.g. /admin/author, /a/b/c). Route-group-scoped not-found files only cover
// misses INSIDE their own tree:
//   src/app/(site)/not-found.tsx                            → (site) misses
//   src/app/(lang)/language_pages/[lang_code]/not-found.tsx → localized misses
// Without this file Next falls back to its built-in plain 404 document.
//
// 2026-08-26 — history of this file, in two steps
// -----------------------------------------------
// (1) Root-layout split: `src/app/layout.tsx` was deleted so each top-level
//     group could own its own <html lang>. That made this file illegal —
//     a root-level not-found has no root layout above it, and the build fails
//     with "not-found.tsx doesn't have a root layout". It was deleted, and
//     unmatched URLs fell back to Next's built-in 404.
// (2) `src/app/layout.tsx` was re-added as a PASSTHROUGH (renders only
//     `children`, no <html>/<body>) purely so this file could come back. Read
//     the long comment in that file before touching either.
//
// Because the root layout renders nothing, this file must emit the FULL
// document itself — <html>, <body>, fonts and globals.css — exactly like
// src/app/global-error.tsx always has. (Emitting a bare <section> as a direct
// child of <html> is a hydration error: "<html> cannot contain a nested
// <section>", which is why the pre-split version wrapped it in <body>.)
//
// Deliberately NO <SiteShell> and NO PR_Header / PR_Footer: a hard 404 on a
// path that matches nothing shouldn't pay for the head-script API call,
// analytics, the categories/counter fetches or the deferred widget bundle.
// In-app 404s (a bad /reports/<slug>, /blog/<slug>, …) do NOT come through
// here — they hit (site)/not-found.tsx and keep the full site chrome.
//
// Metadata is re-exported from (site)/not-found so SEO stays in one place.
// 2026-10-27: was `import "./globals.css";` — de-duplicated away by the
// bundler, so /a/b shipped with no CSS. See not-found.css.
// import "./globals.css";
import "./not-found.css";
import { fontVariables } from "./fonts";
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";

export { generateMetadata } from "./(site)/not-found";

export default function NotFound() {
  // OLD (pre-split) — kept per the repo "do not delete old code" rule. Back
  // then src/app/layout.tsx supplied <html>, so this returned only a <body>:
  //   return (
  //     <body className="antialiased">
  //       <ErrorPage />
  //     </body>
  //   );
  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased">
        <ErrorPage />
      </body>
    </html>
  );
}
