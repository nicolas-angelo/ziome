import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["sonly-nonvisional-mckenna.ngrok-free.dev"],
  cacheComponents: true,
  outputFileTracingIncludes: {
    "/*": ["./content/**/*.mdx"],
  },
  partialPrefetching: true,
  async rewrites() {
    const docsOrigin = new URL(
      process.env.DOCS_ORIGIN || "http://127.0.0.1:3001",
    ).origin;
    return [
      {
        source: "/docs/:path*",
        destination: `${docsOrigin}/docs/:path*`,
      },
    ];
  },
};

export default nextConfig;
