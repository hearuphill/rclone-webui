import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: 'dist',
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
