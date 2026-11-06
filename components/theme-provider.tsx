"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes chèn một thẻ <script> để đặt sáng/tối trước khi trang hiện ra (tránh nháy màu).
// Trên máy chủ script chạy bình thường; trên trình duyệt đổi type để React 19 không báo lỗi
// "Encountered a script tag while rendering React component" (script đã chạy xong từ trước).
const scriptProps = typeof window === "undefined" ? undefined : ({ type: "application/json" } as const);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange scriptProps={scriptProps}>
      {children}
    </NextThemesProvider>
  );
}
