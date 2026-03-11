import { SEO, seoLogo } from "@/data/seoConstants";

export function generatePriceTrendProductSchema(product: Record<string, string>) {
  const pageUrl = product.url || SEO.BASE_URL;

  return {
    "@type": "Product",
    name: product.name,
    description: product.description,
    url: pageUrl,
    image: product.image || seoLogo(),
    ...(product.category ? { category: product.category } : {}),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      url: pageUrl,
      seller: {
        "@type": "Organization",
        name: SEO.ORG_NAME,
      },
    },
  };
}
