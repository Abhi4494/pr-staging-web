export const SEO = {
  ORG_NAME: "Procurement Resource",
  BASE_URL:
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com",
  // Brand logo used by EVERY JSON-LD schema in src/lib/seo-data/ -- both as the
  // `publisher.logo` of the Article/Report schemas and as the `image` fallback
  // when an entity has no image of its own.
  //
  // 2026-08-26: repointed from the OLD "Procurement Resource by CLAIGHT" lockup
  // to the new "Procurement Resource | claight" logo (public/pr_claight_logo_v2.webp,
  // 1172x212), the asset shipped in 8ebc116d and already rendered by PR_Header,
  // the get-in-touch Header/Footer and the DPW pages. The schemas were the last
  // place still emitting the retired mark.
  //
  // Old value (retired logo -- kept for rollback):
  // LOGO_PATH: "/pr-logo.webp",
  LOGO_PATH: "/pr_claight_logo_v2.webp",

  // Organization schema's `logo` field (generateOrganizationSchema).
  //
  // 2026-08-26: was "/pr-logo.web" -- note the missing "p". That typo made
  // Organization.logo resolve to a 404 for as long as it has been live, so the
  // Organization entity effectively had no logo at all in Google's eyes.
  // Now points at the same new asset as LOGO_PATH above; kept as a separate
  // constant so a distinct full-lockup asset can be swapped in later without
  // touching the article/product schemas.
  //
  // Old value (typo'd, 404s -- kept for reference):
  // LOGO_FULL_PATH: "/pr-logo.web",
  LOGO_FULL_PATH: "/pr_claight_logo_v2.webp",
  LICENSE_PATH: "/term-and-condition",
} as const;

export const seoUrl = (path: string) => `${SEO.BASE_URL}${path}`;
export const seoLogo = () => seoUrl(SEO.LOGO_PATH);
export const seoLogoFull = () => seoUrl(SEO.LOGO_FULL_PATH);
export const seoLicense = () => seoUrl(SEO.LICENSE_PATH);

export function formatSeoDate(date: string): string {
  if (!date) return "";
  const parsed = new Date(date);
  if (isNaN(parsed.getTime())) return date;
  return parsed.toISOString().replace("Z", "+00:00");
}
