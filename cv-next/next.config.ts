// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  outputFileTracingRoot: process.cwd(),
  transpilePackages: ["next-mdx-remote"],
  turbopack: { root: process.cwd() },
};

export default nextConfig;
