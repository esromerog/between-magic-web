import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// This computer's addresses on the local network. They change with the Wi-Fi.
const lanAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter((a) => a.family === "IPv4" && !a.internal)
  .map((a) => a.address);

const nextConfig: NextConfig = {
  /* config options here */
  // Lets a phone on the same Wi-Fi load dev resources (HMR) from this machine's LAN IP.
  allowedDevOrigins: lanAddresses,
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
