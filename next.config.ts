import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack ignores stray lockfiles elsewhere.
  turbopack: {
    root: path.resolve(__dirname),
  },
  // The contact page became the consultation page.
  async redirects() {
    return [{ source: "/contact", destination: "/consultation", permanent: true }];
  },
};

export default nextConfig;
