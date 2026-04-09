import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    blog: {
      stale: 300,       // 5 minutes client cache
      revalidate: 3600, // 1 hour server revalidation
      expire: 86400,    // 1 day max cache lifetime
    },
  },
};

export default nextConfig;
