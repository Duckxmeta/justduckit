import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/featured",
        destination: "/social",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
