// Root-level not-found.tsx — catches 404s for paths that don't match any
// segment in the app (e.g. /admin/author). Without this, Next.js falls back
// to its built-in default 404 (black screen) because the existing
// (site)/not-found.tsx only covers misses *inside* the (site) group.
//
// Why we own a <body> here instead of just re-exporting (site)/not-found:
// the root layout (src/app/layout.tsx) deliberately renders ONLY <html> —
// <head>/<body> are delegated to each route group's layout. A root not-found
// short-circuits group layouts entirely, so if we don't emit a <body> the
// ErrorPage's <section> ends up as a direct child of <html> → React
// hydration error ("<html> cannot contain a nested <section>").
//
// Metadata is re-exported from (site)/not-found so SEO stays in one place.
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";

export { generateMetadata } from "./(site)/not-found";

export default function NotFound() {
  return (
    <body className="antialiased">
      <ErrorPage />
    </body>
  );
}
