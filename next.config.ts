import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'c.taskracer.id.vn',
        port: '',
        pathname: '/storage/get/**',
      },
    ],
  },
};

export default nextConfig;
