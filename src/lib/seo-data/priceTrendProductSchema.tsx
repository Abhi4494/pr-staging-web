import { SEO, seoLogo, seoUrl } from "@/data/seoConstants";

interface PriceTrendProductSchemaInput {
  name: string;
  description: string;
  url?: string;
  image?: string;
  category?: string;
}

export function generatePriceTrendProductSchema(
  product: PriceTrendProductSchemaInput,
) {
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
    ...(product.category ? { category: product.category } : {}),
    offers: {
      "@type": "Offer",
      // priceSpecification: {
      //   "@type": "PriceSpecification",
      //   priceCurrency: "USD",
      // },
      price: "999",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pageUrl,
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: SEO.ORG_NAME,
        url: SEO.BASE_URL,
        logo: {
          "@type": "ImageObject",
          url: seoLogo(),
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        url: seoUrl("/return-policy"),
      },
    },
  };
}
