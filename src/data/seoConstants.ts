export const SEO = {
  ORG_NAME: "Procurement Resource",
  BASE_URL:
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com",
  LOGO_PATH: "/pr-logo.webp",
  LOGO_FULL_PATH: "/assets/images/logo.png",
  LICENSE_PATH: "/term-and-condition",
} as const;

export const seoUrl = (path: string) => `${SEO.BASE_URL}${path}`;
export const seoLogo = () => seoUrl(SEO.LOGO_PATH);
export const seoLogoFull = () => seoUrl(SEO.LOGO_FULL_PATH);
export const seoLicense = () => seoUrl(SEO.LICENSE_PATH);
