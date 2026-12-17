import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: [{
      source: "/",
      has: [{ type: "host", value: "(?:www\\.)?astraportrait\\.com" }],
      destination: "/luminous/index.html"
    }], afterFiles: [], fallback: [] };
  },
  async redirects() {
    // Keep API callbacks, webhooks and existing static resources on their original host.
    return [{
      source: "/:section(admin|allies|charts|gifts|journey|library|login|reports|self|stars)/:rest*",
      has: [{ type: "host", value: "(?:www\\.)?astraportrait\\.com" }],
      destination: "https://astraportrait.app/:section/:rest*",
      permanent: false
    }];
  },
  allowedDevOrigins: ["100.95.71.62", "tony-m3", "127.0.0.1"],
  transpilePackages: ["@astra/contracts", "@astra/db", "@astra/testkit", "@astra/ui"]
};

export default nextConfig;
