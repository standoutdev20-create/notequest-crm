import type { NextConfig } from "next";

const API_URL = process.env.API_URL || "http://localhost:5050";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image (see Dockerfile).
  output: "standalone",
  experimental: {
    // Article cover uploads (max 5 MB) go through a Server Action.
    serverActions: { bodySizeLimit: "6mb" },
  },
  async rewrites() {
    // Uploaded images are served by the API.
    return [{ source: "/uploads/:path*", destination: `${API_URL}/uploads/:path*` }];
  },
};

export default nextConfig;
