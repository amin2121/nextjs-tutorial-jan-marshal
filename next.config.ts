import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        hostname: "cdn.pixabay.com",
        protocol: "https",
        port: ""
      },
      {
        hostname: "unsplash.com",
        protocol: "https",
        port: ""
      },
      {
        hostname: "kindhearted-egret-407.convex.cloud",
        protocol: "https",
        port: ""
      }
    ]
  }
};

export default nextConfig;
