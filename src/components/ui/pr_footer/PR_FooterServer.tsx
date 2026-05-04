/**
 * Async server-component wrapper around `<PR_Footer />`.
 *
 * Why this exists:
 *   `PR_Footer` is "use client" (it owns the newsletter-form state via
 *   `useState`), so it cannot itself perform Next.js server-cached fetches.
 *   This wrapper does the fetching on the server and hands the result down
 *   to the client component as props.
 *
 * Why this lives next to the footer (not in the layout):
 *   See `PR_HeaderServer.tsx` — moving the fetch out of the public layout
 *   unblocks the page from waiting on header / footer data. Layout no
 *   longer awaits, and PR_HeaderServer / page / PR_FooterServer render in
 *   parallel.
 *
 * `fetchCategoriesCached` is also called by PR_HeaderServer for the same
 * request. React.cache() dedupes the call to a single fetch; the underlying
 * `next: { revalidate: 3600 }` ISR keys add a second layer of dedupe across
 * requests.
 */
import { fetchCategoriesCached } from "@/lib/common/api.cached";
import PR_Footer from "./index";

export default async function PR_FooterServer() {
  // Helper already swallows errors and returns null, so a plain await is safe.
  const categoriesResponse = await fetchCategoriesCached();

  // Drives the "Industries" footer column (first 4 entries).
  const categories =
    categoriesResponse && Array.isArray(categoriesResponse.data)
      ? categoriesResponse.data
      : [];

  return <PR_Footer categories={categories} />;
}
