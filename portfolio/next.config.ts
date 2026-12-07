import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ['172.20.10.5', '192.168.31.26', '192.168.31.200', '172.20.10.4'],
};

export default nextConfig;
