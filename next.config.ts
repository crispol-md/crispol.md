import type { NextConfig } from "next";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://crispol.md")
  .trim()
  .replace(/^http:\/\//i, "https://")
  .replace(/^https:\/\/www\./i, "https://")
  .replace(/\/+$/, "");

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react"],
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    qualities: [75, 80, 85, 90],
  },
  async redirects() {
    return [
      {
        source: "/catalog",
        has: [{ type: "query", key: "category", value: "sofas" }],
        destination: "/catalog/sofas",
        permanent: true,
      },
      {
        source: "/catalog",
        has: [{ type: "query", key: "category", value: "beds" }],
        destination: "/catalog/beds",
        permanent: true,
      },
      {
        source: "/ro/catalog",
        has: [{ type: "query", key: "category", value: "sofas" }],
        destination: "/ro/catalog/sofas",
        permanent: true,
      },
      {
        source: "/ro/catalog",
        has: [{ type: "query", key: "category", value: "beds" }],
        destination: "/ro/catalog/beds",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Link",
            value: `<${SITE_URL}/llms.txt>; rel="describedby"; type="text/markdown"`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
