import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hot reload config
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'course-api.itmc.io.vn',
        port: '',
        pathname: '/storage/get/**',
      },
      {
        protocol: 'https',
        hostname: 'course-api.itmc.io.vn',
        port: '',
        pathname: '/storage/get/**',
      },
      {
        protocol: 'http',
        hostname: '103.118.28.250',
        port: '9000',
        pathname: '/course/**',
      },
    ],
  },
  webpack: (config, { isServer }) => {
    config.resolve.alias.canvas = false;
    
    // Enable watch mode
    if (!isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    
    return config;
  },
  output: 'standalone',
};

export default nextConfig;
