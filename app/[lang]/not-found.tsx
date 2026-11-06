"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n-provider";
import { localePath } from "@/lib/i18n";

// Trang 404 nằm trong layout nên đọc được ngôn ngữ hiện tại từ I18nProvider
export default function NotFound() {
  const { locale, dict } = useI18n();
  const t = dict.notFound;
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-center justify-center gap-4 pt-[72px] text-center">
      <title>{`${t.title} | Tiệm Bánh Mây`}</title>
      <meta name="robots" content="noindex, follow" />
      <p className="font-heading text-[6rem] leading-none font-bold text-caramel">404</p>
      <h1 className="text-[clamp(1.8rem,4vw,2.4rem)]">{t.heading}</h1>
      <p className="max-w-md text-muted-foreground">{t.text}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button asChild><Link href={localePath(locale, "/")}>{t.home}</Link></Button>
        <Button asChild variant="dark"><Link href={localePath(locale, "/#menu")}>{dict.common.viewMenu}</Link></Button>
      </div>
    </section>
  );
}
