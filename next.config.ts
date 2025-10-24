import type { NextConfig } from "next";

const nextConfig = {
  allowedDevOrigins: process.env.NODE_ENV === 'development' ? ['*'] : undefined,
} as NextConfig;

export default nextConfig;
