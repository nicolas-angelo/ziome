import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["sonly-nonvisional-mckenna.ngrok-free.dev"],
  cacheComponents: true,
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
        // Re-enable the docs and their discovery endpoints when ready to ship.
        // "/docs/:path*", "/docs.md", "/docs.mdx", "/api/docs/:path*",
        // "/.well-known/ai-catalog.json", "/.well-known/ard.json",
        // "/.well-known/api-catalog", "/.well-known/agent-skills/:path*",
        // "/agent-readability.json", "/llms.txt", "/llms-full.txt", "/skill.md", "/openapi.json",
        // "/blume-search.json",
        "/blog/:path*", "/blog.md", "/blog.mdx", "/_astro/:path*",
        "/favicon.svg", "/blume-assets/:path*", "/og/:path*",
      ].map((source) => ({ source, destination: `${docsOrigin}${source}` })),
    ];
  },
};

export default nextConfig;
