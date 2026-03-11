import { SEO, seoLogo } from "@/data/seoConstants";

export function generatePCRProductSchema(product: {
  name: string;
  description: string;
  url?: string;
  image?: string;
  slug?: string;
  category?: string | string[];
}) {
  const pageUrl = product.url || SEO.BASE_URL;

  console.log(pageUrl, product.slug, product.slug?.toUpperCase(), "sljdcn");

  const sku = product.slug
    ? `PCR-${product.slug.toUpperCase().replace(/-/g, "-")}`
    : "";

  const category = product.category
    ? Array.isArray(product.category)
      ? product.category.join(", ")
      : product.category
    : "Chemical Production Cost Reports";

  return {
    "@type": "Product",
    name: product.name,
    description: product.description,
    url: pageUrl,
    image: product.image || seoLogo(),
    ...(sku ? { sku } : {}),
    brand: {
      "@type": "Brand",
      name: SEO.ORG_NAME,
    },
    category,
    offers: [
      {
        "@type": "Offer",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: pageUrl,
        seller: {
          "@type": "Organization",
          name: SEO.ORG_NAME,
        },
      },
    ],
  };
}
