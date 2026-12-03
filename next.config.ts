import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Lets a phone on the same Wi-Fi load dev resources (HMR) from this machine's LAN IP.
  allowedDevOrigins: ["10.20.84.27", "192.168.1.129"],
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
    // Every screen waits for the live SpacetimeDB connection in the browser,
    // so don't check each page for server-rendered instant navigations.
    instantInsights: { validationLevel: "manual-warning" },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
