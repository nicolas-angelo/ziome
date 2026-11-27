import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["sonly-nonvisional-mckenna.ngrok-free.dev"],
  cacheComponents: true,
  outputFileTracingIncludes: {
    "/*": ["./content/**/*.mdx"],
  },
  partialPrefetching: true,
};

export default nextConfig;
