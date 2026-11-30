import { SEO, seoLogoFull } from "@/data/seoConstants";

export function generateOrganizationSchema() {
  return {
    "@type": "Organization",
    name: SEO.ORG_NAME,
    description:
      "Procurement Resource provides procurement intelligence, price trend analysis, cost models, and market insights for commodities, chemicals, and industrial products to support sourcing and supply chain decisions.",
    url: `${SEO.BASE_URL}/`,
    logo: seoLogoFull(),
    telephone: "+1-254-254-1750",
    email: "sales@procurementresource.com",
    parentOrganization: {
      "@type": "Organization",
      name: "Claight Corporation",
    },
    // numberOfEmployees: {
    //   "@type": "QuantitativeValue",
    //   minValue: 200,
    //   maxValue: 500,
    // },
    sameAs: [
      "https://twitter.com/procurementres",
      "https://www.instagram.com/procurementresource/",
      "https://www.linkedin.com/company/procurement-resource-official/",
      "https://www.facebook.com/procurementresourceofficial",
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "30 North Gould Street",
        addressLocality: "Sheridan",
        addressRegion: "Wyoming",
        postalCode: "82801",
        addressCountry: "US",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Level IV, C 130, Sector 2",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
      },
    ],
  };
}
