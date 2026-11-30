import type { NextConfig } from "next";

const API_ORIGIN =
  process.env.API_ORIGIN ?? "https://f-and-f-collections-backend.onrender.com";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: [new URL(`${API_ORIGIN}/**`)],
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75],
    minimumCacheTTL: 2_678_400, // 31 days — GridFS URLs are immutable
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: `${API_ORIGIN}/:path*`,
      },
    ];
  },
};

export default nextConfig;
