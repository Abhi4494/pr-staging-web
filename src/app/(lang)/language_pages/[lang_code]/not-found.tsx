// ============================================================================
// not-found boundary for the localized tree (2026-08-26 root-layout split).
//
// Before the split this tree lived under (site)/(public) and inherited
// `src/app/(site)/not-found.tsx`. Moving it into its own root-layout group cut
// that inheritance, so every `notFound()` thrown by a localized layout/page
// (bad lang code, unpublished translation, non-200 from the report API) would
// have fallen through to Next's bare built-in 404. This restores parity.
//
// It sits at the [lang_code] segment, i.e. INSIDE this tree's root layout, so
// the 404 still renders with the full site chrome (header/footer/analytics)
// and with the correct <html lang> for the language it was requested under.
//
// Metadata is re-exported from (site)/not-found so the SEO copy for a 404 page
// stays defined in exactly one place — same trick `src/app/not-found.tsx` uses.
// ============================================================================
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";

export { generateMetadata } from "../../../(site)/not-found";

export default function LocalizedNotFound() {
  return <ErrorPage />;
}
