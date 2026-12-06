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
  // Holding site: the front page and two interactives (with their study endpoints).
  // Every other address goes to the front page until the new site launches.
  async redirects() {
    return [
      {
        source: "/:path((?!_next/|favicon\\.ico$|lab/(?:phone|subway|finitude)$|api/lab/(?:phone|subway|finitude)$).+)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
