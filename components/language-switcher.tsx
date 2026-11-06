"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Nút chuyển Việt ⇄ Anh, giữ nguyên trang đang xem */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, dict } = useI18n();
  const segments = useSelectedLayoutSegments().filter((s) => !s.startsWith("__"));
  const path = segments.length ? `/${segments.join("/")}` : "/";
  const target = locale === "vi" ? "en" : "vi";

  return (
    <Link
      href={localePath(target, path)}
      hrefLang={target}
      lang={target}
      aria-label={dict.nav.switchLanguage}
      className={cn("grid h-10 min-w-10 place-items-center rounded-full px-2 text-sm font-bold tracking-wide transition-colors", className)}
    >
      {target.toUpperCase()}
    </Link>
  );
}
