"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu as MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose, SheetDescription } from "@/components/ui/sheet";
import { CartButton } from "@/components/cart-sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useI18n } from "@/components/i18n-provider";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, dict } = useI18n();
  // Đọc trang hiện tại theo cây route (không dùng usePathname vì URL tiếng Việt được viết lại ngầm)
  const segments = useSelectedLayoutSegments().filter((s) => !s.startsWith("__"));
  const isHome = segments.length === 0;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled;
  const links = [
    { href: localePath(locale, "/#menu"), label: dict.nav.menu },
    { href: localePath(locale, "/#gioi-thieu"), label: dict.nav.about },
    { href: localePath(locale, "/#danh-gia"), label: dict.nav.reviews },
    { href: localePath(locale, "/#lien-he"), label: dict.nav.contact },
  ];
  const orderHref = localePath(locale, "/#dat-banh");
  const iconBtn = solid ? "hover:bg-foreground/10" : "hover:bg-white/15";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background,box-shadow,color] duration-300",
        solid ? "bg-background/95 text-foreground shadow-[0_2px_16px_rgba(0,0,0,0.06)] backdrop-blur-md" : "text-white"
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link href={localePath(locale, "/")} className="font-heading text-2xl font-bold whitespace-nowrap" aria-label={dict.nav.homeAria}>
          Tiệm Bánh <span className={cn("italic", solid ? "text-accent-foreground" : "text-[#ffe9c7]")}>Mây</span>
        </Link>

        <nav aria-label={dict.nav.mainLabel} className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="font-medium whitespace-nowrap opacity-90 underline-offset-[6px] hover:underline hover:opacity-100">
              {l.label}
            </Link>
          ))}
          <div className="flex items-center gap-0.5">
            <LanguageSwitcher className={iconBtn} />
            <ThemeToggle className={iconBtn} />
            <CartButton className={iconBtn} />
          </div>
          <Button asChild size="sm">
            <Link href={orderHref}>{dict.nav.order}</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-0.5 lg:hidden">
          <LanguageSwitcher className={iconBtn} />
          <ThemeToggle className={iconBtn} />
          <CartButton className={iconBtn} />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={dict.nav.openMenu} className={iconBtn}>
                <MenuIcon className="size-6!" />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="pt-16 pb-6" closeLabel={dict.common.close}>
              <SheetTitle className="sr-only">{dict.nav.menuTitle}</SheetTitle>
              <SheetDescription className="sr-only">{dict.nav.menuDesc}</SheetDescription>
              <nav aria-label={dict.nav.mobileLabel} className="container-page flex flex-col">
                {links.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <Link href={l.href} className="border-b py-3.5 text-lg font-medium">
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild className="mt-4">
                    <Link href={orderHref}>{dict.nav.order}</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
