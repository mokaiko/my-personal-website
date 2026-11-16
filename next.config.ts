import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  // All images are local (src/assets), so no remote image hosts are allowed.
};

export default nextConfig;
