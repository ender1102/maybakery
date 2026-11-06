"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cartCount, cartTotal, useCart } from "@/store/cart";
import { getItem } from "@/lib/data";
import { useI18n } from "@/components/i18n-provider";
import { fmt, localePath } from "@/lib/i18n";
import { cn, formatPrice } from "@/lib/utils";

/** Đọc giỏ hàng đã lưu trong trình duyệt sau khi trang tải xong */
export function CartHydrator() {
  useEffect(() => {
    useCart.persist.rehydrate();
  }, []);
  return null;
}

export function CartButton({ className }: { className?: string }) {
  const { dict } = useI18n();
  const lines = useCart((s) => s.lines);
  const setOpen = useCart((s) => s.setOpen);
  const count = cartCount(lines);
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setOpen(true)}
      aria-label={count > 0 ? fmt(dict.cart.buttonAria, { n: count }) : dict.cart.buttonAriaEmpty}
      className={cn("relative", className)}
    >
      <ShoppingBag className="size-5!" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 grid min-w-5 h-5 place-items-center rounded-full bg-primary px-1 text-[0.7rem] font-bold text-white">
          {count}
        </span>
      )}
    </Button>
  );
}

export function QtyControl({ slug, qty, size = "sm" }: { slug: string; qty: number; size?: "sm" | "md" }) {
  const setQty = useCart((s) => s.setQty);
  const { locale, dict } = useI18n();
  const name = getItem(slug, locale)?.name ?? "";
  const btn = size === "sm" ? "size-8" : "size-10";
  return (
    <div className="inline-flex items-center rounded-full border-[1.5px] border-input bg-card">
      <button type="button" className={`${btn} grid place-items-center rounded-full hover:bg-secondary disabled:opacity-40`} onClick={() => setQty(slug, qty - 1)} disabled={qty <= 1} aria-label={fmt(dict.cart.decrease, { name })}>
        <Minus className="size-3.5" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={50}
        value={qty}
        onChange={(e) => setQty(slug, Number(e.target.value))}
        aria-label={fmt(dict.cart.quantity, { name })}
        className="w-9 bg-transparent text-center text-sm font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" className={`${btn} grid place-items-center rounded-full hover:bg-secondary disabled:opacity-40`} onClick={() => setQty(slug, qty + 1)} disabled={qty >= 50} aria-label={fmt(dict.cart.increase, { name })}>
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}

export function CartSheet() {
  const { lines, isOpen, setOpen, remove } = useCart();
  const total = cartTotal(lines);
  const { locale, dict } = useI18n();
  const t = dict.cart;

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent closeLabel={dict.common.close}>
        <SheetHeader>
          <SheetTitle>{t.title}</SheetTitle>
          <SheetDescription>{lines.length > 0 ? fmt(t.count, { n: cartCount(lines) }) : t.emptyShort}</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-secondary">
              <ShoppingBag className="size-7 text-primary" />
            </div>
            <p className="text-muted-foreground">{t.empty}</p>
            <Button asChild onClick={() => setOpen(false)}>
              <Link href={localePath(locale, "/#menu")}>{dict.common.viewMenu}</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-5">
              {lines.map((l) => {
                const item = getItem(l.slug, locale);
                if (!item) return null;
                return (
                  <li key={l.slug} className="flex gap-3 border-b pb-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={`/images/${item.image}`} alt={item.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={localePath(locale, `/menu/${item.slug}`)} onClick={() => setOpen(false)} className="font-heading text-lg leading-tight font-semibold hover:underline">
                          {item.name}
                        </Link>
                        <button type="button" onClick={() => remove(l.slug)} aria-label={fmt(dict.common.remove, { name: item.name })} className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <QtyControl slug={l.slug} qty={l.qty} />
                        <span className="font-semibold text-brand">{formatPrice(item.price * l.qty, locale)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <SheetFooter className="border-t bg-card">
              <div className="flex items-center justify-between text-lg">
                <span>{dict.common.total}</span>
                <strong className="text-brand">{formatPrice(total, locale)}</strong>
              </div>
              <Button asChild size="lg" onClick={() => setOpen(false)}>
                <Link href={localePath(locale, "/#dat-banh")}>{t.checkout}</Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
