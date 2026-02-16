import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    // Force all user agents to receive blocking metadata
  htmlLimitedBots: /.*/,// This regex matches all user agents
  images: {
    // Enable Next.js image optimization for better performance
    // unoptimized: true, // Disabled for performance - saves ~888 KiB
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
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias.canvas = false;
    }
    return config;
  },
};

export default nextConfig;
