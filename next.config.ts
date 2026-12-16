import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json exists at d:\ — pin the workspace root to this project.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
