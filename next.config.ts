import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  /* config options here */
  // Force all user agents to receive blocking metadata
  htmlLimitedBots: /.*/, // This regex matches all user agents

  // Enable CSS optimization for better FCP (requires: npm install critters)
  // experimental: {
  //   optimizeCss: true,
  // },

  images: {
    // Image optimization enabled for performance (removed unoptimized: true)
    domains: [
      "api.claight.net",
      "adminportal.procurementresource.com",
      "adminportal-new.procurementresource.com",
      "www.procurementresource.com",
      "localhost",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "procurementresource.com",
      },
    ],
  },

  // Cache headers for static assets - improves repeat visit performance
  async headers() {
    return [
      {
        // Static assets - cache for 1 year (immutable)
        source: "/:all*(svg|jpg|jpeg|png|gif|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // JS/CSS chunks - cache with revalidation
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  //redirects
  async redirects() {
    return [
      // reports/[slug]/[tab] -> request-sample
      {
        source: "/reports/:slug/:tab(request-customization|ask-an-analyst)",
        destination: "/reports/:slug/request-sample",
        permanent: true, // 308
      },

      // production-cost-report-store/[slug]/[tab] -> request-sample
      {
        source:
          "/production-cost-report-store/:slug/:tab(request-customization|ask-an-analyst|enquiry-before-buying)",
        destination: "/production-cost-report-store/:slug/request-sample",
        permanent: true, // 308
      },
    ];
  },

  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias.canvas = false;
    }
    return config;
  },
};

export default withBundleAnalyzer(nextConfig);
