import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'hp-api.onrender.com' },
      { protocol: 'https', hostname: 'ik.imagekit.io' },
      { protocol: 'https', hostname: 'www.clipartmax.com' },
      { protocol: 'https', hostname: 'via.placeholder.com' },
    ],
  }
};

export default nextConfig;
