"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n-provider";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { dict } = useI18n();
  // Chỉ biết giao diện thật sau khi trang chạy trên trình duyệt; icon đổi bằng CSS nên không bị nháy
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? dict.nav.themeLight : dict.nav.themeDark}
    >
      <Moon className="size-5! dark:hidden" />
      <Sun className="hidden size-5! dark:block" />
    </Button>
  );
}
