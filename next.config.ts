import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Force all user agents to receive blocking metadata
  htmlLimitedBots: /.*/, // This regex matches all user agents

  images: {
    // Enable Next.js image optimization for better performance
    // Removed unoptimized: true to enable automatic image optimization
    unoptimized: true,
    // formats: ["image/webp", "image/avif"], // Modern image formats for better compression
    // deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], // Responsive image sizes
    // imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // Icon and small image sizes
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

  // Add security and performance headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Security Headers
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN", // Prevents clickjacking
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff", // Prevents MIME type sniffing
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block", // XSS protection for older browsers
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin", // Privacy protection
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()", // Disable unnecessary features
          },
          // Content Security Policy - Basic configuration
          // You may need to adjust based on your external resources
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'", // Basic CSP to prevent embedding
          },
        ],
      },
      // Cache static assets for better performance
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable", // 1 year cache
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=43200", // 1 day cache
          },
        ],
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

export default nextConfig;
