// next.config.js
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  output: "standalone",
  crossOrigin: 'anonymous',
  images: {
    domains: ['bestinter.s3.ap-southeast-1.amazonaws.com', "i.pinimg.com", "images.unsplash.com", "www.biztrip.co.uk", "d2hcphlb0pfq72.cloudfront.net", 's3-alpha-sig.figma.com'],
  },
  env: {
    API_BASE_URL: process.env.API_BASE_URL,
  }
};

export default nextConfig;
