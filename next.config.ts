import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  // Holding page: every other address goes to the front page until the new site launches.
  async redirects() {
    return [{ source: "/:path((?!_next|favicon\\.ico).+)", destination: "/", permanent: false }];
  },
};

export default nextConfig;
