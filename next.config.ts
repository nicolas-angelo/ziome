import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["sonly-nonvisional-mckenna.ngrok-free.dev"],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
