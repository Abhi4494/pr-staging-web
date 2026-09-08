import { AxiosError } from "axios";

// Detail-page fetchers (MCR/PCR/price-trend report/product, blog, newsletter,
// news-and-articles, category-center, author, purchase) used to catch EVERY
// failure mode — a genuine backend 404, a network drop, a timeout, a 5xx from
// an overloaded backend — and collapse them all to the same `null`/falsy
// return value. The page then did `if (!data) notFound()`, so a transient API
// hiccup on a REAL slug rendered the same hard 404 as a slug that never
// existed (team-reported 2026-09-08, root cause found 2026-09-02).
//
// Fetchers now use this to split the two cases in their catch block:
//   - genuine absence (backend responded with a definite 4xx) -> keep
//     returning null, the existing `if (!data) notFound()` is correct
//   - transient failure (no response at all, or a 5xx) -> throw a plain
//     Error instead, which the Server Component lets propagate so the
//     nearest error.tsx boundary renders the "Something went wrong" page
//
// Must return a boolean only, never re-throw or return the raw error here —
// callers decide what to do with the classification, and the raw AxiosError
// object must never re-enter a fetcher's return value (see the 2026-09-01
// RSC-crash fix: Server Component return values must stay plain/serializable).
export function isTransientApiError(err: unknown): boolean {
  const axiosErr = err as AxiosError;
  // No `response` at all = the request never got a server answer (network
  // drop, DNS failure, timeout, CORS) - always transient.
  if (!axiosErr?.response) return true;
  const status = axiosErr.response.status;
  // 5xx = the backend answered but failed on its own side - transient.
  return typeof status === "number" && status >= 500;
}

// Backend quirk (found 2026-09-08 testing the fix above): `master/blog/view`
// and `master/news-and-articles/details` answer a genuine "this slug does
// not exist" with HTTP 500 (not 404) — confirmed live:
//   GET master/blog/view/<bogus-slug> -> 500 {"statusCode":500,"message":"Blog Details not found"}
// Every OTHER detail endpoint (MCR, PCR report/product, category-center)
// correctly 404s on a bad slug, so `isTransientApiError` above is right for
// them. For these two specifically, a bare `status >= 500` check would
// misclassify EVERY nonexistent slug as "temporarily unavailable" instead of
// "not found" — not just during a real outage, permanently. The response
// body's `message` is the only signal that survives the wrong status code,
// so fetchers for these two endpoints must check this FIRST, before falling
// back to isTransientApiError for anything that isn't this specific shape.
export function isBackendNotFoundDespiteErrorStatus(err: unknown): boolean {
  const axiosErr = err as AxiosError<{ message?: string }>;
  const message = axiosErr?.response?.data?.message;
  return typeof message === "string" && /not found/i.test(message);
}

export const TRANSIENT_API_ERROR_MESSAGE =
  "We're having trouble loading this page right now. Please try again in a few moments.";
