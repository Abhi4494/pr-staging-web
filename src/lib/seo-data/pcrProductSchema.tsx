import { SEO, seoLogo, seoUrl } from "@/data/seoConstants";

interface PCRProductSchemaInput {
  name: string;
  description: string;
  url?: string;
  image?: string;
  slug?: string;
  category?: string | string[];
  price?: string;
}

export function generatePCRProductSchema(product: PCRProductSchemaInput) {
  const pageUrl = product.url || SEO.BASE_URL;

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
    "@id": `${pageUrl}#product`,
    name: product.name,
    description: product.description,
    image: product.image || seoLogo(),
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    ...(sku ? { sku, productID: sku } : {}),
    category,
    brand: {
      "@type": "Brand",
      name: SEO.ORG_NAME,
    },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      ...(product.price ? { price: product.price } : {}),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: SEO.ORG_NAME,
        url: SEO.BASE_URL,
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        url: seoUrl("/return-policy"),
      },
    },
  };
}
