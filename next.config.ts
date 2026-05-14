import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/drishti-ai', // Matches the repo name
  assetPrefix: '/drishti-ai/',
};

export default nextConfig;
