// next.config.js
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["s3-alpha-sig.figma.com", "i.pinimg.com", "images.unsplash.com"],
  },
};

export default nextConfig;
