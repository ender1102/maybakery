import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Giá VNĐ: "350.000đ" (tiếng Việt) hoặc "350,000₫" (tiếng Anh) */
export function formatPrice(n: number, locale: "vi" | "en" = "vi") {
  return locale === "en" ? n.toLocaleString("en-US") + "₫" : n.toLocaleString("vi-VN") + "đ";
}
