import path from "node:path";
import type { NextConfig } from "next";

// Where the FleetFlow backend runs. The browser calls /api/... on this app and Next.js forwards it there,
// so the session cookie stays first-party and no CORS setup is needed.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  // A stray package-lock.json exists at d:\ — pin the workspace root to this project.
  turbopack: { root: path.resolve(__dirname) },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
