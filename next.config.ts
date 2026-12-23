import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
  images: { qualities: [75, 90] },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
