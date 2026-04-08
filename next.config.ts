import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Extend prerendering timeout from 60s to 120s for slow API responses during build
  staticPageGenerationTimeout: 120,

  // Force all user agents to receive blocking metadata
  htmlLimitedBots: /.*/,

  // Tree-shake large libraries — only bundle the exports actually used.
  // Native to Next.js (no install needed). Prevents lucide-react, nivo, d3
  // from shipping their full packages when only a few exports are imported.
  experimental: {
    optimizePackageImports: ["lucide-react", "@nivo/core", "@nivo/line", "d3"],
  },

  // Remove console.log statements in production builds.
  // Reduces bundle size slightly and prevents debug info leaking to users.
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Enable gzip/brotli compression for all responses
  compress: true,

  // Remove X-Powered-By: Next.js header (security — don't reveal tech stack)
  poweredByHeader: false,

  images: {
    // AVIF is ~50% smaller than WebP. Browsers that support AVIF get smaller images.
    // Falls back to WebP for older browsers automatically.
    formats: ["image/avif", "image/webp"],

    // Cache optimized images for 1 year (31536000 seconds).
    // Default is 60 seconds — meaning images are re-optimized every minute.
    // Since our images rarely change, 1 year cache saves CPU and improves TTFB.
    minimumCacheTTL: 31536000,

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

    // Custom device sizes to match actual carousel display sizes
    // 384 = mobile carousel, 768 = 384×2 for Retina, 430 = desktop carousel
    deviceSizes: [384, 430, 640, 750, 768, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 430],
  },

  // Cache headers for static assets
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|gif|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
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

  async redirects() {
    return [
      {
        source: "/reports/:slug/:tab(request-customization|ask-an-analyst)",
        destination: "/reports/:slug/request-sample",
        permanent: true,
      },
      {
        source:
          "/production-cost-report-store/:slug/:tab(request-customization|ask-an-analyst|enquiry-before-buying)",
        destination: "/production-cost-report-store/:slug/request-sample",
        permanent: true,
      },
      {
        source: "/should-cost-model",
        destination: "/digital-should-cost-model",
        permanent: true,
      },
    ];
  },

  // Disable canvas on server to prevent PDF.js SSR errors
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias.canvas = false;
    }
    return config;
  },
};

export default nextConfig;
