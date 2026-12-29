import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 强制统一末尾斜杠，避免 canonical 与 hreflang 出现 /path 与 /path/ 分裂
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
