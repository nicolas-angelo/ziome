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
      // Vite emits root-relative module URLs while serving hydrated docs locally.
      ...(process.env.NODE_ENV === "development"
        ? ["/@id/:path*", "/@fs/:path*", "/@vite/:path*", "/@react-refresh",
           "/src/:path*", "/node_modules/:path*", "/.cache/vite/:path*"].map((source) => ({
            source,
            destination: `${docsOrigin}${source}`,
          }))
        : []),
      {
        source: "/docs/:path*",
        destination: `${docsOrigin}/docs/:path*`,
      },
    ];
  },
};

export default nextConfig;
