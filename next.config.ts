// next.config.js
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  output: "standalone",
  crossOrigin: 'anonymous',
  images: {
    domains: ["s3-alpha-sig.figma.com", "i.pinimg.com", "images.unsplash.com", "www.biztrip.co.uk"],
  },
};

export default nextConfig;
