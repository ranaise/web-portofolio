import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/games", destination: "/projects#sekai", permanent: false },
      { source: "/games/starpatch", destination: "/projects#starpatch", permanent: false },
      { source: "/games/frostbite", destination: "/projects#frostbite", permanent: false },
    ];
  },
};

export default nextConfig;
