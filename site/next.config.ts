import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/cp-test-next',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
