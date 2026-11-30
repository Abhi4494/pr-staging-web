import { SEO, seoLogo, seoUrl } from "@/data/seoConstants";

interface ProductSchemaInput {
  name: string;
  description: string;
  url: string;
  image?: string;
  category?: string | string[];
  price?: string;
}

export function generateProductSchema(product: ProductSchemaInput) {
  const pageUrl = product.url || SEO.BASE_URL;

  return {
    "@type": "Product",
    "@id": `${pageUrl}#product`,
    name: product.name,
    description: product.description,
    url: pageUrl,
    image: product.image || seoLogo(),
    brand: {
      "@type": "Brand",
      name: SEO.ORG_NAME,
    },
    ...(product.category
      ? {
          category: Array.isArray(product.category)
            ? product.category.join(", ")
            : product.category,
        }
      : {}),
    offers: {
      "@type": "Offer",
      ...(product.price ? { price: product.price } : {}),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pageUrl,
      seller: {
        "@type": "Organization",
        name: SEO.ORG_NAME,
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        url: seoUrl("/return-policy"),
      },
    },
  };
}
