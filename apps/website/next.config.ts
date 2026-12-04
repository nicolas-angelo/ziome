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
      process.env.DOCS_ORIGIN || "http://127.0.0.1:3002",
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
      ...[
        "/docs/:path*", "/docs.md", "/docs.mdx", "/blog/:path*", "/blog.md", "/blog.mdx", "/_astro/:path*",
        "/favicon.svg", "/.well-known/ai-catalog.json", "/.well-known/ard.json",
        "/.well-known/api-catalog", "/.well-known/agent-skills/:path*",
        "/agent-readability.json", "/llms.txt", "/llms-full.txt", "/skill.md", "/openapi.json",
        "/blume-assets/:path*", "/blume-search.json", "/api/docs/:path*", "/og/:path*",
      ].map((source) => ({ source, destination: `${docsOrigin}${source}` })),
    ];
  },
};

export default nextConfig;
