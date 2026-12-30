import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  images: {
    // Serve our crisp optimized local files directly without Next.js quality=75 re-compression blur
    unoptimized: true,
  },
};

export default nextConfig;
