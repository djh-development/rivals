import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "marvelrivalsapi.com",
      },
    ],
  },
};

export default nextConfig;
