import { SEO, seoLogo } from "@/data/seoConstants";

export function generateCostAnalysisProductSchema(product: {
  name: string;
  description: string;
  url?: string;
  image?: string;
  price?: string;
  category?: string | string[];
}) {
  const pageUrl = product.url || SEO.BASE_URL;

  const category = product.category
    ? Array.isArray(product.category)
      ? `${product.category.join(", ")} Production Cost Reports`
      : `${product.category} Production Cost Reports`
    : "";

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
    ...(!!category ? { category } : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      ...(product.price ? { price: product.price } : {}),
      availability: "https://schema.org/InStock",
      url: pageUrl,
      seller: {
        "@type": "Organization",
        name: SEO.ORG_NAME,
      },
    },
  };
}
