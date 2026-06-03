import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local Windows builds: the default ".next/types" path is blocked by a
  // security policy on this machine, so dev/build output goes to "dist".
  // In CI (e.g. Cloudflare Workers Builds) set NEXT_DIST_DIR=.next so the
  // OpenNext adapter finds the standard output directory.
  distDir: process.env.NEXT_DIST_DIR ?? "dist",
  reactCompiler: true,
  images: {
    // Serve modern, far smaller formats than the source PNGs at request time.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
