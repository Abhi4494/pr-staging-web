// `seoUrl` import temporarily dropped 2026-05-05 — only used inside the
// now-commented `offers.hasMerchantReturnPolicy` block. Restore alongside
// the `offers` block when pricing is reinstated.
import { SEO, seoLogo /*, seoUrl */ } from "@/data/seoConstants";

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
      url: pageUrl,
      priceCurrency: "USD",
      "availability": "https://schema.org/InStock",
    },
    // `offers` block commented out 2026-05-05 — price was removed per
    // requirement (may return in future). An Offer without `price` or
    // `priceSpecification` is invalid for Google Product rich results
    // and triggers Search Console "missing field 'price'" warnings, so
    // the entire block is hidden rather than left dangling. Restore the
    // whole block (and re-add `price`) when pricing is reinstated.
      // priceSpecification: {
      //   "@type": "PriceSpecification",
      // },
    //   // price: "999",
    //   priceCurrency: "USD",
    //   availability: "https://schema.org/InStock",
    //   url: pageUrl,
    //   itemCondition: "https://schema.org/NewCondition",
    //   seller: {
    //     "@type": "Organization",
    //     name: SEO.ORG_NAME,
    //     url: SEO.BASE_URL,
    //     logo: {
    //       "@type": "ImageObject",
    //       url: seoLogo(),
    //     },
    //   },
    //   hasMerchantReturnPolicy: {
    //     "@type": "MerchantReturnPolicy",
    //     url: seoUrl("/return-policy"),
    //   },
    // },
  };
}
