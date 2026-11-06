"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { useI18n } from "@/components/i18n-provider";
import { getCategoryName, type MenuItem } from "@/lib/data";
import { localePath } from "@/lib/i18n";
import { formatPrice } from "@/lib/utils";

export function MenuCard({
  item,
  headingLevel = "h3",
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px",
}: {
  item: MenuItem;
  headingLevel?: "h2" | "h3";
  /** Độ rộng ảnh khi hiển thị, để Next.js gửi đúng cỡ ảnh (lưới ở trang chi tiết khác kệ menu ở trang chủ) */
  sizes?: string;
}) {
  const Heading = headingLevel;
  const { locale } = useI18n();
  const href = localePath(locale, `/menu/${item.slug}`);
  return (
    <Card className="group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 animate-fade-up">
      <Link href={href} className="relative block aspect-[1/0.85] overflow-hidden" tabIndex={-1} aria-hidden>
        <Image
          src={`/images/${item.image}`}
          alt={item.name}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <Badge className="self-start">{getCategoryName(item.category, locale)}</Badge>
        <Heading className="text-xl font-semibold">
          <Link href={href} className="hover:text-brand">
            {item.name}
          </Link>
        </Heading>
        <p className="flex-1 text-[0.93rem] text-muted-foreground">{item.desc}</p>
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-dashed pt-3">
          <strong className="text-lg text-brand">{formatPrice(item.price, locale)}</strong>
          <AddToCartButton slug={item.slug} name={item.name} compact />
        </div>
      </div>
    </Card>
  );
}
