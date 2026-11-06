import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cho phép khung xem trước của Replit tải tài nguyên khi chạy dev (không ảnh hưởng Vercel)
  allowedDevOrigins: [
    "127.0.0.1",
    ...(process.env.REPLIT_DEV_DOMAIN ? [process.env.REPLIT_DEV_DOMAIN] : []),
    "*.replit.dev",
    "*.*.replit.dev",
    "*.repl.co",
    "*.replit.app",
  ],
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
