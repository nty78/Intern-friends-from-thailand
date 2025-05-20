import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  output: "standalone",
  crossOrigin: 'anonymous',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 's3-alpha-sig.figma.com' },
      { protocol: 'https', hostname: 'i.pinimg.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  }
};

export default nextConfig;
