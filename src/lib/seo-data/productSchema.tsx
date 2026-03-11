import { SEO, seoLogo } from "@/data/seoConstants";

export function generateProductSchema(product: Record<string, string>) {
  const pageUrl = product.url || SEO.BASE_URL;

  return {
    "@type": "Product",
    name: product.name,
    description: product.description,
    url: pageUrl,
    image: product.image || seoLogo(),
    brand: {
      "@type": "Brand",
      name: SEO.ORG_NAME,
    },
    ...(product.category ? { category: product.category } : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pageUrl,
      seller: {
        "@type": "Organization",
        name: SEO.ORG_NAME,
      },
    },
  };
}
