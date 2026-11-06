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
    // Thêm cỡ 448/540 để ảnh bánh ở hero và thẻ menu trên điện thoại không phải tải bản 640/750
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 448, 540],
  },
};

export default nextConfig;
