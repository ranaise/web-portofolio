import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/orca-sw.js",
      headers: [
        { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
      ],
    }];
  },
  async redirects() {
    return [
      { source: "/games", destination: "/projects#sekai", permanent: false },
      { source: "/games/starpatch", destination: "/projects#starpatch", permanent: false },
      { source: "/games/frostbite", destination: "/projects#frostbite", permanent: false },
    ];
  },
};

export default nextConfig;
